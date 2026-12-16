import {
  PptxEditorComponent,
  Toolbar,
  ThumbnailView,
  Magnification,
  Navigation,
  Print,
  SlideShow,
  Editor,
  Inject
} from '@syncfusion/ej2-react-pptxeditor';

function App() {
  return (
    <div className='control-section'>
      <PptxEditorComponent id='container' documentPath='https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'>
        <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]} />
      </PptxEditorComponent>
    </div>
  );
}

export default App;