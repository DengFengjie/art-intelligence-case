var tme={};
tme.init=$(function(){

    var browser = (function(){
        var ua = window.navigator.userAgent.toLowerCase(), sys = null, s;
        if(s = ua.match(/rv:([\d.]+)\) like gecko/)){sys = {type:'ie',version:s[1]};}
        else if(s = ua.match(/msie ([\d.]+)/)){sys = {type:'ie',version:s[1]};}
        else if(s = ua.match(/firefox\/([\d.]+)/)){sys = {type:'firefox',version:s[1]};}
        else if(s = ua.match(/chrome\/([\d.]+)/)){sys = {type:'chrome',version:s[1]};}
        else if(s = ua.match(/opera.([\d.]+)/)){sys = {type:'opera',version:s[1]};}
        else if(s = ua.match(/version\/([\d.]+).*safari/)){sys = {type:'safari',version:s[1]};}
        else if(s = ua.match(/ucbrowser\/([\d.]+)/)){sys = {type:'uc',version:s[1]};}
        else if(s = ua.match(/micromessenger\/([\d.]+)/)){sys = {type:'wx',version:s[1]};}
        else{sys = {type:'unknown',version:'unknown'};}
        sys.isMobile = !!ua.match(/AppleWebKit.*Mobile.*!/) || !!ua.match(/(iPhone|iPod|Android|ios|iPad)/i);
        return sys;
    })();
    
    /*检测IE*/
    if(browser.type =="ie" && browser.version < 8){
        location.href="http://www.jltech.cn/upgradeBrowser/";
    }

    /*判断谷歌27*/
    if(browser.type == 'chrome' && browser.version <= 27){
        $('.font_scale8, .font_scale10').addClass('font_adjust');
    }

      if (!(/msie [6|7|8|9]/i.test(navigator.userAgent))){
        new WOW().init();
    };

   
     tme.fnnav();

   
     $('#menu').mmenu();


})
    $(function() {
         $('.searbtn').click(function(event) {
            var e = event || window.event;
            e.preventDefault();
            e.stopPropagation();
            $('.cd-popup').addClass('is-visible');
        });

        $('.cd-popup-container').click(function(event) {
            var e = event || window.even;
            e.stopPropagation();
        });

        $(document).click(function(event){
           $('.cd-popup').removeClass('is-visible');
        });

         $('.cd-popup-close').click(function(event){
           $('.cd-popup').removeClass('is-visible');
        });
        // 搜索end
        $('.tan_btn').click(function() {
            $('.hui_box').fadeIn();
        });
        $('.tan_close').click(function() {
            $('.hui_box').fadeOut();
        });
        

})

$(document).ready( tme.init );
tme.fnnav=function(){
    function fnnav(el){
      $(el).css({"opacity":"1","height":"auto"});
    }
    
    var init = $('.nav ul .nLi.on').index();
    $(".nav ul .nLi").hover(function(){
       if(!$(this).hasClass('on')){
          $(this).addClass('cur');
          $('.nav ul .nLi.on').removeClass('on');
        }
        $(this).find(".navSub").stop().slideDown(300,function(){
          fnnav(this);
          })

        },function(){
           $('.nav ul .nLi').eq(init).addClass('on');
           $(this).removeClass('cur');
           
          $(this).find(".navSub").stop().fadeOut(300,function(){
          fnnav(this); 
        })  
    });
    $(".nav ul .nLi .navSub").hover(function(){
        fnnav(this); 
    })
   /*头部滚动*/
     $(document).ready(function() {
       $(window).scroll(function() {
         var currTop = $(window).scrollTop();
         if (currTop < 35) {
           $('.navWrap').removeClass('tophide');
           

         } else {
           $('.navWrap').addClass('tophide');
           
         }
       });
       if( $(window).scrollTop() > 0){
           $('.navWrap').addClass('tophide');

        }

     })   

}

