const n=`---
title: 旅游后端从 create_app 到蓝图拆分
excerpt: 旅游 APP 后端从空目录到能跑，create_app 工厂、扩展 init 顺序、蓝图 url_prefix 与 run.py 启动，第一次写 Flask 时的目录约定。
category: 后端开发
categoryId: backend
date: 2025-07-03
author: 徐宁
project: travel-app
series: flask-notes
---

做旅游 APP 时，我第一次用 Python Flask 写竞赛后端。究理 APP 那年用的是 Express，这次换栈，目标仍是让队友的移动端和我的管理台能调用同一套接口。重新修订时，我也把原文里过于笼统的说法改掉：工厂和蓝图能整理代码，但配置、权限和迁移仍需要单独处理。

## 为什么用应用工厂，而不是一个巨大的 main.py

我选应用工厂，是因为项目需要在启动、数据库迁移和后续检查时创建应用实例。它适合这个场景；小型 Flask 程序也可以直接创建全局应用对象。

好处在我这个项目里很具体：

1. 扩展 db、jwt、bcrypt 可以在 init_app 时绑定，测试或迁移脚本也能复用同一套配置
2. 扩展先建实例再绑定应用，减少模型模块反向导入应用对象的机会
3. 配置集中：Config 类管数据库 URI、JWT 密钥、管理员 API Key，不散落在各个文件

目录结构：

\`\`\`
TavelBackData/
├── run.py                 # 入口：create_app() 后 app.run()
├── app/
│   ├── __init__.py        # create_app、扩展实例、蓝图注册
│   ├── config.py          # Config 类
│   ├── database.py        # SQLAlchemy db 实例
│   ├── models.py          # ORM 模型
│   ├── auth.py            # auth_bp：注册 / 登录
│   ├── routes.py          # routes_bp：景点 / 帖子 / 行程…
│   └── users.py           # users_bp：用户相关
└── migrations/            # Flask-Migrate
\`\`\`

## 扩展实例：先创建，后 init_app

app/__init__.py 里把扩展放在模块顶层，不要在 create_app 里 new 多次：

\`\`\`python
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt
from flask_cors import CORS
from flask_migrate import Migrate

jwt = JWTManager()
bcrypt = Bcrypt()
migrate = Migrate()
\`\`\`

database.py 单独导出 db：

\`\`\`python
from flask_sqlalchemy import SQLAlchemy
db = SQLAlchemy()
\`\`\`

这样 models.py 可以 from app.database import db，而 __init__.py 里再 db.init_app app，避免模型文件 import 时应用还未创建。

## 这份项目骨架的初始化顺序

下面是说明结构的简化示例，蓝图前缀只在注册时配置一次。原项目曾同时在蓝图定义和注册时写 \`/api/auth\`，那样会拼出重复路径；要以实际路由表验证最终 URL。

\`\`\`python
def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    bcrypt.init_app(app)

    from app.routes import routes_bp
    from app.auth import auth_bp
    from app.users import users_bp
    app.register_blueprint(routes_bp)
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(users_bp, url_prefix='/api/users')

    # 允许的前端来源按部署环境配置
    CORS(app, resources={r"/api/*": {"origins": app.config['ALLOWED_ORIGINS']}})
    return app
\`\`\`

要点：

| 步骤 | 原因 |
|------|------|
| 先 config 再 init_app | 扩展读 SQLALCHEMY_DATABASE_URI 等配置 |
| 路由模块延后导入 | 避免路由、模型和应用对象互相导入；不应靠 app_context 掩盖导入时查询数据库 |
| register_blueprint 带 url_prefix | auth_bp 内写 /login，对外是 /api/auth/login |
| CORS 限制来源 | 避免无条件允许所有网页来源；它仍不提供鉴权 |
| 数据库结构 | 迁移由单独的部署步骤执行，不在每次创建应用时改表 |

我当时为解决导入错误，把模型导入放进 \`app_context\`，运行时确实顺了。但回头看，更该检查的是循环导入和模块导入时是否执行了数据库操作。定义模型通常不需要应用上下文；实际查询数据库才需要。把所有导入都塞进上下文，只会让问题更难定位。

## 蓝图：按业务拆文件

### auth_bp auth.py

专注注册、登录、JWT 签发，前缀 /api/auth：

\`\`\`python
auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    ...

@auth_bp.route('/login', methods=['POST'])
def login():
    ...
\`\`\`

### routes_bp routes.py

体量最大：景点、评论、帖子、点赞、行程、上传、管理员接口。挂在根路径 /：

\`\`\`python
routes_bp = Blueprint('routes', __name__)

@routes_bp.route('/attractions', methods=['GET'])
def get_attractions():
    ...
\`\`\`

### users_bp users.py

用户维度的补充接口，前缀 /api/users，与 routes 里管理员 CRUD 分工。

规则：一个蓝图文件对应一类 URL 空间；函数名用动词加资源，路径用 REST 风格，方便和前端 \`api.get('/attractions')\` 对齐。

## config.py：环境相关集中管理

\`\`\`python
class Config:
    BCRYPT_LOG_ROUNDS = 12
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL')  # 本地 travelapp 库
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY')
    JWT_ACCESS_TOKEN_EXPIRES = 360000  # 历史演示配置；实际单位与有效期需核对
    JWT_TOKEN_LOCATION = ['headers']
    JWT_HEADER_NAME = 'Authorization'
    JWT_HEADER_TYPE = 'Bearer'
    ADMIN_API_KEY = os.getenv('ADMIN_API_KEY')  # 仅记录竞赛版做法
    BASE_DIR = ...
    SERVER_URL = os.getenv('SERVER_URL')  # 上传文件返回 URL 的前缀
\`\`\`

竞赛项目里我曾把密钥写在类里赶进度。服务端凭证应放在服务端配置，不能交给浏览器端管理台；即使用 Vite 环境变量注入，构建后仍可见。旧方案的权限边界见[鉴权复盘](/blog/travel-flask-jwt-dual-auth)。

## run.py：入口

\`\`\`python
from app import create_app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')
\`\`\`

开发时 \`python run.py\`；部署方式需按运行环境选择，不能用一条启动命令代表已完成生产部署。\`debug=True\` 只适合本地调试。

## 与 Express 骨架的对比

| 概念 | Flask 本项目 | Express 常见写法 |
|------|----------------|------------------|
| 入口 | create_app 工厂 | const app = express |
| 路由模块 | Blueprint 与 register_blueprint | express.Router 与 app.use |
| 配置 | app.config.from_object Config | dotenv 与 process.env |
| ORM | Flask-SQLAlchemy | 手写 SQL 或 mysql2 |

第一次写 Flask 时，把 Blueprint 当成 Express 的 Router 子应用理解，上手会快很多。

## 第一个可验证接口

蓝图注册完成后，访问根路径应返回字符串：

\`\`\`python
@routes_bp.route('/')
def home():
    return 'Welcome to the homepage!'
\`\`\`

管理台能连上、移动端能拿到 JSON，说明最基本的路由与跨域配置通了；还要分别检查数据库连接、认证、错误返回和具体业务数据。下一步才是在 \`models.py\` 定义表结构并处理迁移。

## 小结

这套骨架让我从 Express 过渡到 Flask 时有个可读的入口。但 \`routes.py\` 后来收进景点、帖子、行程和上传，已经偏大。再迭代时会按业务模块继续拆，并先检查接口规则；应用工厂保持稳定，不等于后端结构已经完成。

标签：Flask
`;export{n as default};
