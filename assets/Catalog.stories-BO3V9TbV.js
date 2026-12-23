import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as t,fn as n}from"./iframe-Ch26IyVN.js";import{n as r,t as i}from"./Button-CYwTjD20.js";import{n as a,t as o}from"./Badge-Bjrd6DFB.js";import{n as s,t as c}from"./Card-DkTV1re2.js";import{n as l,t as u}from"./Carousel-B_LnB5Ik.js";import{a as d,i as f,n as p,t as m}from"./catalog-DL8v8wMi.js";import{n as h,t as g}from"./Lightbox-DhrKbzC0.js";import{n as _,t as v}from"./Timeline-DLppKvX4.js";import{n as y,t as b}from"./LineClamp-8Y-cmF27.js";import{n as x,t as S}from"./Spoiler-CgSTyeYj.js";import{n as C,t as w}from"./StarRating-DXbcpV78.js";var T,E,D;function O(){return(O=e((()=>{t(),l(),h(),_(),y(),x(),s(),a(),r(),C(),p(),T={title:`Pages/Catalog`,tags:[`autodocs`],render:()=>({components:{Carousel:u,Lightbox:g,Timeline:v,LineClamp:b,Spoiler:S,Card:c,Badge:o,Button:i,StarRating:w},setup:()=>({galleryItems:m,timelineItems:d,synopsis:f,open:n(!1),index:n(0)}),template:`
      <main class="moe-catalog-demo">
        <header class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge>作品资料</Badge>
            <h1 class="mt-3 text-3xl font-bold tracking-tight">星图与远行记录</h1>
            <p class="mt-2 text-sm text-muted">插画：青羽 Sora · 企划：白夜编辑部 · 游戏与书籍信息站组合示例</p>
          </div>
          <Button @click="open = true">放大查看</Button>
        </header>
        <div class="moe-catalog-grid">
          <div class="grid content-start gap-6">
            <Carousel v-model:index="index" label="作品截图" :items="galleryItems" />
            <Card title="作品简介">
              <LineClamp :text="synopsis" :lines="3" />
              <div class="mt-4">
                <Spoiler><p>以下为终章讨论：记录者终于找到了星图的原作者。</p></Spoiler>
              </div>
            </Card>
          </div>
          <div class="grid content-start gap-6">
            <Card title="读者评分">
              <StarRating label="社区评分" :model-value="4" :max="5" readonly />
            </Card>
            <Card title="发行记录">
              <Timeline label="发行时间线" :items="timelineItems" />
            </Card>
          </div>
        </div>
        <Lightbox v-model:open="open" v-model:index="index" title="作品截图" :items="galleryItems" />
      </main>
    `})},E={},D=[`Default`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}}})))()}O();export{E as Default,D as __namedExportsOrder,T as default};