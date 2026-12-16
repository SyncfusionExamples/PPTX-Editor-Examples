<template>
  <div id="app">
    <ejs-pptxeditor ref="editor" id="container" documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
    </ejs-pptxeditor>
  </div>
</template>

<script>
import {
  PptxEditorComponent,
  Toolbar,
  ThumbnailView,
  Magnification,
  Navigation,
  Print,
  SlideShow,
  Editor
} from '@syncfusion/ej2-vue-pptxeditor';

export default {
  name: 'App',
  components: {
    'ejs-pptxeditor': PptxEditorComponent
  },
  provide: {
    pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]
  }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>