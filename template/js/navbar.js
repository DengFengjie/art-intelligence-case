class HeaderComponent extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
<!-- 以下为菜单栏模版，可复用 -->

<header class="m_header clearfix"> 
  <a href="index.html" class="m_logo"><img src="skin/images/logo.png" alt=""/></a>
  <a href="#menu" class="menua"><img src="skin/images/b_nav_icon.png" alt=""></a>
  
</header>


<nav id="menu" style="display: none;">
  <ul>
  
   <li><a href="index.html" target="_self">首页</a></li>
  
          

    <li><a href="2.html" >文化遗产</a>
     	        
    </li>
    
          
    <li><a href="3.html" >非物质文化遗产</a>
     	        
      <ul>
             
         	<li><a href="3_1.html" >戏剧类</a></li>
					<li><a href="3_2chuantongjiyi.html" >传统技艺类</a></li>
					<li><a href="3_3xisu.html" >习俗类</a></li>
		               
      </ul>
      
    </li>
    
          
    <li><a href="4.html" >科普</a>
     	        
      <ul>
             
         	<li><a href="4_1ertong.html" >儿童科普</a></li>
					<li><a href="4_2jiankang.html" >健康科普</a></li>
		               
      </ul>
      
    </li>
    
          
    <li><a href="6.html" >关于我们</a></li>
    
    
  </ul>

</nav>


<!-- wap header -->   
<div class="navWrap clearfix">
  <div class="padding2 clearfix">
      <span class="searbtn fr"><i class="searchBtn"></i><i class="searchclose"></i></span> 
      <!-- 左上角logo，已编辑位置和大小 -->
      <h1 class="logo fl" style="margin-left: -6%;"><a href="index.html"><img src="skin/images/logo.png"  style="margin-left: 2%; transform: scale(0.85);"></a></h1>

      <div class="nav fr">
          <ul class="clearfix">
          
        <li class="nLi fl">
						
              <h3><a href="index.html" target="_self">首页</a></h3>
                           
        </li>	
          
                 

    
          
     
     				<li class="nLi fl">
						                                 
              <h3><a href="2.html" >文化遗产</a></h3>
              
                              
            </li>
    
          
     
     				<li class="nLi fl">
						                             
              <h3><a href="3.html" >非物质文化遗产</a></h3>
              
              <div class="navSub ">
                <ul>
                
               			<li><a href="3_1xiju.html" >戏剧类</a></li>
                    <li><a href="3_2chuantongjiyi.html" >传统技艺类</a></li>
                    <li><a href="3_3xisu.html" >习俗类</a></li>
		        
                </ul>
              </div>
                              
            </li>
    
          
     
     				<li class="nLi fl">                    
                        
              <h3><a href="4.html" >科普</a></h3>
              
              <div class="navSub navSub2">
                <ul>
                
               			<li><a href="4_1ertong.html" >儿童科普</a></li>
                    <li><a href="4_2jiankang.html" >健康科普</a></li>
		        
                </ul>
              </div>
                              
            </li>
    
          

          
     
     				<li class="nLi fl">
						                             
              <h3><a href="6.html" >关于我们</a></h3>
              
            </li>



            
            <li class="nLi fl"></li>
    
              
   
          </ul>
          
      </div>
    </div>

</div>


<div class="cd-popup">
    <div class="cd-popup-container hidden_search">
         <form name="frmInfoSearch"  action="http://www.tjclwh.com/index.php" >
            <div class="search_wrap clearfix">
                <input type="text" name="keyword" id="keyword"  class="sear_txt" placeholder="搜索关键词">
                <input type="submit" value="搜索" class="sear_btn">
            </div>
        </form>
        <a href="javascript:;" class="cd-popup-close close_btn">
        </a>
    </div>
</div>  
            

<!-- 以上为菜单 --> 
  
      `;

    // 从 localStorage 加载并更新高亮项
    this.updateActiveNavFromStorage();
    // 设置点击事件以保存当前项到 localStorage
    this.setNavigationClickHandler();
  }

  // 更新导航栏的高亮项
  updateActiveNavFromStorage() {
    const savedId = localStorage.getItem('activeNavId'); // 获取存储的编号
    if (savedId) {
      // 清除所有的 `on` 类
      this.clearActiveNav();
/*       // 为存储的编号对应的项添加 `on` 类
      const activeItem = this.querySelector(`.nLi.fl[data-id="${savedId}"]`);
      if (activeItem) {
        activeItem.classList.add('on');
      } */
    }
  }

  // 清除所有导航项的 `on` 类
  clearActiveNav() {
    const navItems = this.querySelectorAll('.nLi.fl');
    navItems.forEach(nav => nav.classList.remove('on'));
  }

  // 设置点击事件，点击后保存当前导航项编号到 localStorage
  setNavigationClickHandler() {
    const navItems = this.querySelectorAll('.nLi.fl'); // 选择所有导航项

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        // 获取当前点击项的编号
        const itemId = item.getAttribute('data-id');
        console.log(itemId);
        // 更新 localStorage 中的 activeNavId
        localStorage.setItem('activeNavId', itemId);

        // 不阻止默认跳转行为，依赖浏览器跳转
      });
    });
  }
}
// 注册 Web Component
customElements.define('header-component', HeaderComponent);