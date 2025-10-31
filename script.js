// 页面加载完成后执行
 document.addEventListener('DOMContentLoaded', function() {
    const actionButton = document.getElementById('actionButton');
    const outputDiv = document.getElementById('output');
    
    // 按钮点击事件处理
    actionButton.addEventListener('click', function() {
        // 显示当前时间
        const now = new Date();
        const timeString = now.toLocaleString('zh-CN');
        
        outputDiv.innerHTML = `
            <div class="message">
                <h3>您点击了按钮！</h3>
                <p>当前时间：${timeString}</p>
                <p>这是一个简单的交互效果示例。</p>
            </div>
        `;
        
        // 添加动画效果
        outputDiv.style.opacity = '0';
        setTimeout(() => {
            outputDiv.style.transition = 'opacity 0.5s ease';
            outputDiv.style.opacity = '1';
        }, 10);
    });
    
    // 添加键盘事件监听
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            actionButton.click();
        }
    });
    
    // 添加页面滚动效果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '1rem 2rem';
            header.style.transition = 'padding 0.3s ease';
        } else {
            header.style.padding = '2rem';
        }
    });
    
    // 初始化输出区域
    outputDiv.innerHTML = '<p>点击上方按钮查看效果</p>';
});