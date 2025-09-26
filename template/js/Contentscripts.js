// scripts.js

document.addEventListener("DOMContentLoaded", function() {

    const blocksData = [
        {
            imageUrl: "../images/header.png",
            title: "标题: Kamala Harris 与 Donald Trump 的权力路径",
            description: "这是一个简短描述，介绍此文章的主题和背景。",
            link0: "./qtong.html",
            articleTitle1: "纪念 Dennis Wong, 获奖图表设计师",
            articleDescription1: "一个简短的描述，提供文章内容的概要。",
            link1: "https://www.baidu.com",
            articleTitle2: "香港熊猫宝宝是如何成长的？",
            articleDescription2: "关于香港熊猫宝宝成长的讨论。",
            link2: "https://www.baidu.com",
            articleTitle3: "香港熊猫宝宝是如何成长的？",
            articleDescription3: "关于香港熊猫宝宝成长的讨论。",
            opinionTitle1: "专家评论1",
            opinionDescription1: "对时事的简短分析。",
            opinionTitle2: "评论2",
            opinionDescription2: "另外一个简短见解。",
            recommendTitle1: "推荐文章标题",
            recommendDescription1: "简短描述推荐内容。",
            recommendTitle2: "其他推荐内容",
            recommendDescription2: "关于内容的简要说明。",
            recommendTitle3: "其他推荐内容",
            recommendDescription3: "关于内容的简要说明。"
        },
        {
            imageUrl: "https://cdn.i-scmp.com/sites/default/files/styles/landscape_250_99/public/d8/images/2024/10/25/cover.jpg?itok=33VQndvR&v=1729834973",
            title: "标题: Kamala Harris 与 Donald Trump 的权力路径",
            description: "这是一个简短描述，介绍此文章的主题和背景。",
            link0: "https://www.baidu.com",
            articleTitle1: "纪念 Dennis Wong, 获奖图表设计师",
            articleDescription1: "一个简短的描述，提供文章内容的概要。",
            link1: "https://www.baidu.com",
            articleTitle2: "香港熊猫宝宝是如何成长的？",
            articleDescription2: "关于香港熊猫宝宝成长的讨论。",
            link2: "https://www.baidu.com",
            articleTitle3: "香港熊猫宝宝是如何成长的？",
            articleDescription3: "关于香港熊猫宝宝成长的讨论。",
            opinionTitle1: "专家评论1",
            opinionDescription1: "对时事的简短分析。",
            opinionTitle2: "评论2",
            opinionDescription2: "另外一个简短见解。",
            recommendTitle1: "推荐文章标题",
            recommendDescription1: "简短描述推荐内容。",
            recommendTitle2: "其他推荐内容",
            recommendDescription2: "关于内容的简要说明。",
            recommendTitle3: "其他推荐内容",
            recommendDescription3: "关于内容的简要说明。"
        },
        // 可以继续添加多个数据块对象...
    ];
    
    fetch("template/featured-block.html")
    .then(response => response.ok ? response.text() : Promise.reject("Featured block template not found"))
    .then(data => {
        // 创建一个临时的 div 元素来解析模板内容
        const templateElement = document.createElement('div');
        templateElement.innerHTML = data;
        const templateContent = templateElement.querySelector('template');

        if (templateContent) {
            const contentContainer = document.getElementById("content-container");

            // 遍历 blocksData 数组，生成对应数量的内容块
            blocksData.forEach(blockData => {
                // 克隆模板内容
                const contentClone = templateContent.content.cloneNode(true);
                
                const link0 = contentClone.querySelector(".featured-link");
                if (link0) link0.href = blockData.link0;
                // 主内容区域
                const imgElement = contentClone.querySelector("img");
                if (imgElement) {
                    imgElement.src = blockData.imageUrl;
                    imgElement.alt = blockData.title;
                }

                const titleElement = contentClone.querySelector("h2");
                if (titleElement) titleElement.textContent = blockData.title;

                const descriptionElement = contentClone.querySelector("p");
                if (descriptionElement) descriptionElement.textContent = blockData.description;

                // 填充文章列表数据
                const articleTitle1 = contentClone.querySelector("[data-article='0'] h3");
                if (articleTitle1) articleTitle1.textContent = blockData.articleTitle1;

                const articleDescription1 = contentClone.querySelector("[data-article='0'] p");
                if (articleDescription1) articleDescription1.textContent = blockData.articleDescription1;

                const articleTitle2 = contentClone.querySelector("[data-article='1'] h3");
                if (articleTitle2) articleTitle2.textContent = blockData.articleTitle2;

                const articleDescription2 = contentClone.querySelector("[data-article='1'] p");
                if (articleDescription2) articleDescription2.textContent = blockData.articleDescription2;

                const articleTitle3 = contentClone.querySelector("[data-article='2'] h3");
                if (articleTitle3) articleTitle3.textContent = blockData.articleTitle3;

                const articleDescription3 = contentClone.querySelector("[data-article='2'] p");
                if (articleDescription3) articleDescription3.textContent = blockData.articleDescription3;

                // 填充观点数据
                const opinionTitle1 = contentClone.querySelector("[data-opinion='0'] h4");
                if (opinionTitle1) opinionTitle1.textContent = blockData.opinionTitle1;

                const opinionDescription1 = contentClone.querySelector("[data-opinion='0'] p");
                if (opinionDescription1) opinionDescription1.textContent = blockData.opinionDescription1;

                const opinionTitle2 = contentClone.querySelector("[data-opinion='1'] h4");
                if (opinionTitle2) opinionTitle2.textContent = blockData.opinionTitle2;

                const opinionDescription2 = contentClone.querySelector("[data-opinion='1'] p");
                if (opinionDescription2) opinionDescription2.textContent = blockData.opinionDescription2;

                // 填充推荐阅读数据
                const recommendTitle1 = contentClone.querySelector("[data-recommendation='0'] h4");
                if (recommendTitle1) recommendTitle1.textContent = blockData.recommendTitle1;

                const recommendDescription1 = contentClone.querySelector("[data-recommendation='0'] p");
                if (recommendDescription1) recommendDescription1.textContent = blockData.recommendDescription1;

                const recommendTitle2 = contentClone.querySelector("[data-recommendation='1'] h4");
                if (recommendTitle2) recommendTitle2.textContent = blockData.recommendTitle2;

                const recommendDescription2 = contentClone.querySelector("[data-recommendation='1'] p");
                if (recommendDescription2) recommendDescription2.textContent = blockData.recommendDescription2;

                const recommendTitle3 = contentClone.querySelector("[data-recommendation='2'] h4");
                if (recommendTitle3) recommendTitle2.textContent = blockData.recommendTitle3;

                const recommendDescription3 = contentClone.querySelector("[data-recommendation='2'] p");
                if (recommendDescription3) recommendDescription2.textContent = blockData.recommendDescription4;

                const recommendTitle4 = contentClone.querySelector("[data-recommendation='3'] h4");
                if (recommendTitle4) recommendTitle2.textContent = blockData.recommendTitle3;

                const recommendDescription4 = contentClone.querySelector("[data-recommendation='3'] p");
                if (recommendDescription4) recommendDescription2.textContent = blockData.recommendDescription4;
                // 将克隆的内容块插入到页面的内容容器中
                contentContainer.appendChild(contentClone);
            });
        } else {
            console.error("Featured block template element not found");
        }
    })
    .catch(error => console.error('Error loading the featured block template:', error));

    });
