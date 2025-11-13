<template>
  <div class="mt-20 text-center" @click="handleClick()">
    跳转到预览pdf页面
  </div>
</template>

<script setup>
// 部署的时候直接跳转打开到这个viewer.html页面就可以，file后面填写你的在线pdf地址，最好在一个域名下，不然可能会有跨域问题
const handleClick = () => {
  // window.location.href = '你的域名' + `/view/web/viewer.html?file=你的pdf地址`
  window.location.href = 'http://localhost:5173' + `/view/web/viewer.html?file=https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf`
};

</script>

<style scoped>

</style>
