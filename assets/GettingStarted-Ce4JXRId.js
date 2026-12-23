import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,E as n,a as r,o as i,y as a}from"./blocks-4qPjV3sN.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Overview/快速上手`}),`
`,(0,c.jsx)(n.h1,{id:`快速上手`,children:`快速上手`}),`
`,(0,c.jsx)(n.h2,{id:`1-引入样式与组件`,children:`1. 引入样式与组件`}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-ts`,children:`import '@moetopia/ui/styles.css'
import { MoeProvider, MoeButton, MoePosterCard } from '@moetopia/ui'
`})}),`
`,(0,c.jsx)(n.h2,{id:`2-配置动态主题`,children:`2. 配置动态主题`}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-vue`,children:`<script setup lang="ts">
import { MoeProvider, createMoeTheme } from '@moetopia/ui'

const theme = createMoeTheme({
  seed: '#39c5bb',
  semanticSeeds: {
    success: '#19764c',
    warning: '#8c5b00',
    danger: '#b32a4b',
  },
})
<\/script>

<template>
  <MoeProvider :theme="theme" mode="dark" density="comfortable" pattern="dots">
    <slot />
  </MoeProvider>
</template>
`})}),`
`,(0,c.jsx)(n.h2,{id:`3-属性说明`,children:`3. 属性说明`}),`
`,(0,c.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`13.5px`,border:`1px solid #272936`,borderRadius:`10px`,overflow:`hidden`},children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{style:{background:`#14151c`,textAlign:`left`},children:[(0,c.jsx)(`th`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`,color:`#989dad`,fontWeight:600},children:`属性`}),(0,c.jsx)(`th`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`,color:`#989dad`,fontWeight:600},children:`可选值`}),(0,c.jsx)(`th`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`,color:`#989dad`,fontWeight:600},children:`说明`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`theme`})}),(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`MoeTheme`})}),(0,c.jsxs)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:[`由 `,(0,c.jsx)(`code`,{children:`createMoeTheme()`}),` 生成的明暗变量表`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`mode`})}),(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`'light' | 'dark' | 'system'`})}),(0,c.jsxs)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:[`默认继承父 Provider 或根节点 `,(0,c.jsx)(`code`,{children:`data-theme`})]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`density`})}),(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`'comfortable' | 'compact'`})}),(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:`同步控制控件高度、菜单行高与面板间距`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`pattern`})}),(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`'none' | 'dots'`})}),(0,c.jsxs)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:[`开启 `,(0,c.jsx)(`code`,{children:`20px × 20px`}),` 极细微点阵背景`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`locale`})}),(0,c.jsx)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:(0,c.jsx)(`code`,{children:`string`})}),(0,c.jsxs)(`td`,{style:{padding:`10px 14px`,borderBottom:`1px solid #272936`},children:[`默认 `,(0,c.jsx)(`code`,{children:`'zh-CN'`}),`，自动注入 Reka UI 中文辅助技术标签`]})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{style:{padding:`10px 14px`},children:(0,c.jsx)(`code`,{children:`translations`})}),(0,c.jsx)(`td`,{style:{padding:`10px 14px`},children:(0,c.jsx)(`code`,{children:`Partial<Translations>`})}),(0,c.jsx)(`td`,{style:{padding:`10px 14px`},children:`按键覆盖无障碍提示文案`})]})]})]}),`
`,(0,c.jsx)(n.h2,{id:`4-ssr-与无闪烁输出`,children:`4. SSR 与无闪烁输出`}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-ts`,children:`import { createMoeTheme, serializeMoeTheme } from '@moetopia/ui/theme'

const css = serializeMoeTheme(createMoeTheme({ seed: '#39c5bb' }), {
  lightSelector: ':root',
  darkSelector: ':root[data-theme="dark"]',
})
`})}),`
`,(0,c.jsxs)(n.p,{children:[`将生成的 CSS 直接注入服务端 HTML `,(0,c.jsx)(n.code,{children:`<style>`}),` 即可在首屏获得确定性配色。`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,c.jsx)(n,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),n(),i()})))()}l();export{s as default};