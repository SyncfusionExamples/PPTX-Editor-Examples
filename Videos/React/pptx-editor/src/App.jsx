import {
  PptxEditorComponent, Inject,
  Toolbar, ThumbnailView,
  Editor, Magnification,
  Navigation, Print, SlideShow
} from '@syncfusion/ej2-react-pptxeditor';

function App() {
  

  return (
    <div className='control-section'>
      <PptxEditorComponent id='pptxEditor'
        documentPath='https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
      >
        <Inject services={[
          Toolbar, ThumbnailView,
          Editor, Magnification,
          Navigation, Print, SlideShow
        ]}>

        </Inject>
      </PptxEditorComponent>
    </div>
  )
}

export default App
