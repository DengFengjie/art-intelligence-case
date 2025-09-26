document.addEventListener("DOMContentLoaded", function() {
    // 图片数据，可以从 API 或者 JSON 文件动态获取
    const imageUrls = [
      'images/feiyi1.png',
      'images/feiyi2.jpg',
      'images/feiyi3.jpg'
    ];

    let currentIndex = 0;
    let autoSwitchInterval;

    // 获取 DOM 元素
    const carouselWrapper = document.getElementById('carouselWrapper');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // 动态加载图片
    function loadImages() {
      // 清空现有内容
      carouselWrapper.innerHTML = '';

      // 创建并添加每张图片
      imageUrls.forEach(url => {
        const item = document.createElement('div');
        item.classList.add('carousel-item');
        const img = document.createElement('img');
        img.src = url;
        item.appendChild(img);
        carouselWrapper.appendChild(item);
      });
    }

    // 控制轮播图切换
    function goToSlide(index) {
      // 防止索引越界
      if (index < 0) index = imageUrls.length - 1;
      if (index >= imageUrls.length) index = 0;

      // 更新当前索引
      currentIndex = index;

      // 更新轮播图展示的图片
      carouselWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    // 绑定按钮事件
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      resetAutoSwitch(); // 点击按钮后重置自动切换
    });

    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      resetAutoSwitch(); // 点击按钮后重置自动切换
    });

    // 自动切换功能
    function startAutoSwitch() {
      // 每隔3秒自动切换一次
      autoSwitchInterval = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 3000);
    }

    // 重置自动切换
    function resetAutoSwitch() {
      clearInterval(autoSwitchInterval); // 清除之前的定时器
      startAutoSwitch(); // 重新启动定时器
    }

    // 初始化
    loadImages();
    goToSlide(currentIndex);
    startAutoSwitch(); // 开始自动切换
  });