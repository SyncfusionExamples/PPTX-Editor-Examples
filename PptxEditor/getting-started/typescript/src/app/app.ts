import {
  PptxEditor,
  Toolbar,
  ThumbnailView,
  Magnification,
  Navigation,
  Print,
  SlideShow,
  Editor
} from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor);

let editor: PptxEditor = new PptxEditor({
  documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
});
editor.appendTo('#pptxEditor');