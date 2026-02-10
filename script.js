// JavaScript 功能实现

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取页面元素
    const loginPage = document.getElementById('login-page');
    const mainPage = document.getElementById('main-page');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const loginFormContainer = document.getElementById('login-form-container');
    const registerFormContainer = document.getElementById('register-form-container');
    const reportBtn = document.getElementById('report-btn');
    const powerbiContainer = document.getElementById('powerbi-container');
    const backBtn = document.getElementById('back-btn');
    const powerbiIframe = document.getElementById('powerbi-iframe');
    
    // 检查URL参数，如果包含login=1，则直接显示主页面
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('login') === '1') {
        loginPage.style.display = 'none';
        mainPage.style.display = 'block';
    }
    
    // Power BI 报表链接（添加参数隐藏底部导航栏和控件）
    const powerbiUrl = 'https://app.powerbi.com/view?r=eyJrIjoiYTcwOGRhMjMtZjEwMC00NmE3LWIyZmItZjEyYzNiYjE0ODQzIiwidCI6IjNiYzczNjFkLTgyNWUtNDUxMy04ZjYyLTI5NmU0ZDg5NzBjMSIsImMiOjEwfQ%3D%3D&navContentPaneEnabled=false&filterPaneEnabled=false&pageView=fitToWidth';
    
    // 销售看板Power BI链接
    const salesDashboardUrl = 'https://app.powerbi.com/view?r=eyJrIjoiODZkYjFhMTktMzcxYi00ZGRhLTllMmYtMTMyMmVjMzFlN2U5IiwidCI6IjNiYzczNjFkLTgyNWUtNDUxMy04ZjYyLTI5NmU0ZDg5NzBjMSIsImMiOjEwfQ%3D%3D&navContentPaneEnabled=false&filterPaneEnabled=false&pageView=fitToWidth';
    
    // 动态更新系统状态数据
    function updateSystemStatus() {
        // 在线用户数（显示为1，符合实际情况）
        const onlineUsers = 1;
        document.getElementById('online-users').textContent = onlineUsers;
        
        // 模拟今日访问数（随机在10-50之间，更符合实际情况）
        const todayVisits = Math.floor(Math.random() * 41) + 10;
        document.getElementById('today-visits').textContent = todayVisits;
        
        // 计算数据更新时间
        function calculateDataUpdateTime() {
            const now = new Date();
            const currentHour = now.getHours();
            
            // 如果当前时间早于10点，数据更新时间为昨天的10点
            // 如果当前时间晚于或等于10点，数据更新时间为今天的10点
            const updateDate = new Date();
            if (currentHour < 10) {
                updateDate.setDate(updateDate.getDate() - 1);
            }
            updateDate.setHours(10, 0, 0, 0);
            
            // 计算更新时间与当前时间的差值
            const diffMs = now - updateDate;
            const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
            const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
            
            let updateText = '';
            if (diffHours > 0) {
                updateText = `${diffHours}小时前`;
            } else if (diffMinutes > 0) {
                updateText = `${diffMinutes}分钟前`;
            } else {
                updateText = '刚刚';
            }
            
            // 格式化更新日期
            const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
            const updateDateStr = updateDate.toLocaleDateString('zh-CN', options);
            
            return `${updateText} (${updateDateStr} 10:00 更新前一天数据)`;
        }
        
        // 更新数据更新时间
        document.getElementById('data-update').textContent = calculateDataUpdateTime();
    }
    
    // 初始化更新系统状态
    updateSystemStatus();
    
    // 每30秒更新一次系统状态
    setInterval(updateSystemStatus, 30000);
    
    // 初始化用户数据
    function initUsers() {
        const users = localStorage.getItem('users');
        if (!users) {
            // 默认管理员用户
            const defaultUsers = [
                {
                    id: 1,
                    username: 'admin',
                    password: 'lrs123456',
                    fullname: '管理员',
                    email: 'leirunshen@aliyun.com',
                    role: 'admin',
                    status: 'active',
                    created_at: new Date().toISOString()
                },
                {
                    id: 2,
                    username: 'user',
                    password: 'password123',
                    fullname: '普通用户',
                    email: 'user@example.com',
                    role: 'user',
                    status: 'active',
                    created_at: new Date().toISOString()
                }
            ];
            localStorage.setItem('users', JSON.stringify(defaultUsers));
        }
    }
    
    // 获取用户列表
    function getUsers() {
        initUsers();
        return JSON.parse(localStorage.getItem('users'));
    }
    
    // 保存用户列表
    function saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // 显示注册表单
    window.showRegisterForm = function() {
        loginFormContainer.style.display = 'none';
        registerFormContainer.style.display = 'block';
    };
    
    // 显示登录表单
    window.showLoginForm = function() {
        registerFormContainer.style.display = 'none';
        loginFormContainer.style.display = 'block';
    };
    
    // 登录表单提交事件
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        
        // 验证用户名和密码
        if (!username || !password) {
            alert('请输入用户名和密码');
            return;
        }
        
        // 检查用户名和密码是否匹配
        const users = getUsers();
        const user = users.find(user => 
            user.username === username && user.password === password
        );
        
        if (user) {
            // 检查用户状态，如果没有status字段，默认为active（兼容旧数据）
            const status = user.status || 'active';
            if (status === 'pending') {
                alert('您的账号正在审批中，请等待管理员审批');
            } else if (status === 'active') {
                // 登录成功，存储当前用户信息到localStorage
                localStorage.setItem('currentUser', JSON.stringify(user));
                // 切换到主页面
                loginPage.style.display = 'none';
                mainPage.style.display = 'block';
            } else {
                alert('您的账号已被禁用，请联系管理员');
            }
        } else {
            // 登录失败，显示错误提示
            alert('用户名或密码错误，请重新输入');
        }
    });
    
    // 注册表单提交事件
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;
        const fullname = document.getElementById('register-fullname').value;
        const email = document.getElementById('register-email').value;
        
        // 验证表单数据
        if (!username || !password || !fullname || !email) {
            alert('请填写所有必填字段');
            return;
        }
        
        // 检查用户名是否已存在
        const users = getUsers();
        const isUsernameExists = users.some(user => user.username === username);
        
        if (isUsernameExists) {
            alert('用户名已存在，请选择其他用户名');
            return;
        }
        
        // 创建新用户
        const newUser = {
            id: users.length > 0 ? Math.max(...users.map(user => user.id)) + 1 : 1,
            username,
            password,
            fullname,
            email,
            role: 'user', // 默认普通用户
            status: 'pending', // 待审批状态
            created_at: new Date().toISOString()
        };
        
        // 模拟发送邮件给管理员
        console.log('发送邮件给管理员 leirunshen@aliyun.com: 新用户注册申请');
        console.log(`用户名: ${username}, 姓名: ${fullname}, 邮箱: ${email}`);
        
        // 添加新用户到列表
        users.push(newUser);
        saveUsers(users);
        
        // 注册成功，显示提示并切换到登录表单
        alert('注册成功，请使用新账号登录');
        showLoginForm();
        
        // 清空注册表单
        registerForm.reset();
    });
    
    // 获取平台头部元素
    const platformHeader = document.querySelector('.platform-header');
    
    // 获取所有平台按钮
    const platformBtns = document.querySelectorAll('.platform-btn');
    
    // 获取所有卡片按钮
    const cardBtns = document.querySelectorAll('.card-btn');
    
    // 显示 Power BI 容器并隐藏平台元素
    function showPowerBI(url, title) {
        powerbiContainer.style.display = 'block';
        powerbiIframe.src = url;
        platformHeader.style.display = 'none';
        document.querySelector('.platform-content').style.display = 'none';
        powerbiIframe.style.height = 'calc(100vh - 60px)';
        powerbiIframe.style.overflow = 'hidden';
        powerbiIframe.style.border = 'none';
        // 更新报表标题
        document.querySelector('.report-title').textContent = title;
    }
    
    // 处理按钮点击事件的通用函数
    function handleButtonClick(btn) {
        if (btn.classList.contains('home-btn')) {
            // 首页按钮，显示首页内容
            document.getElementById('home-content').style.display = 'block';
        } else if (btn.classList.contains('sales-btn')) {
            // 销售看板按钮，使用销售看板链接
            showPowerBI(salesDashboardUrl, '服装销售分析看板');
        } else if (btn.classList.contains('marketing-btn')) {
            // 推广看板按钮
            showPowerBI(powerbiUrl, '服装推广分析看板');
        } else if (btn.id === 'report-btn' || btn.classList.contains('report-btn')) {
            // 查看报表按钮
            showPowerBI(powerbiUrl, '服装数据分析看板');
        } else if (btn.classList.contains('user-btn')) {
            // 用户管理按钮，跳转到用户管理页面
            window.location.href = 'user-management.html';
        }
    }
    
    // 为平台按钮添加点击事件
    platformBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            handleButtonClick(this);
        });
    });
    
    // 为卡片按钮添加点击事件
    cardBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            handleButtonClick(this);
        });
    });
    
    // 返回按钮点击事件
    backBtn.addEventListener('click', function() {
        // 隐藏 Power BI 容器
        powerbiContainer.style.display = 'none';
        // 清空 iframe 源
        powerbiIframe.src = '';
        // 显示平台头部
        platformHeader.style.display = 'block';
        // 显示平台内容区
        document.querySelector('.platform-content').style.display = 'flex';
        // 确保首页内容显示
        document.getElementById('home-content').style.display = 'block';
    });
});

// 数据库连接逻辑（实际项目中应该在后端实现）
// 这里提供数据库表结构设计
/*
-- 用户登录表设计
CREATE TABLE Users (
    UserID INT PRIMARY KEY IDENTITY(1,1),
    Username NVARCHAR(50) NOT NULL UNIQUE,
    Password NVARCHAR(100) NOT NULL,
    FullName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) NOT NULL,
    IsActive BIT DEFAULT 1,
    CreatedDate DATETIME DEFAULT GETDATE()
);

-- 插入默认管理员用户
INSERT INTO Users (Username, Password, FullName, Email)
VALUES ('admin', 'lrs123456', '管理员', 'leirunshen@aliyun.com');
*/

// 注意：实际项目中，数据库连接和验证应该在后端实现
// 前端应该通过 API 与后端通信，而不是直接连接数据库