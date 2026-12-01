import {
    PptxEditorComponent,
    Inject,
    Toolbar,
    ThumbnailView,
    Magnification,
    Navigation,
    Print,
    SlideShow,
    type PptxEditorKeyDownEventArgs
} from '@syncfusion/ej2-react-pptxeditor';

function App() {

    function onKeyDown(args: PptxEditorKeyDownEventArgs): void {
        const keyCode: number = args.event.which || args.event.keyCode;
        const isCtrlKey: boolean =
            (args.event.ctrlKey || args.event.metaKey)
                ? true
                : keyCode === 17;

        // 67 = C, 83 = S, 80 = P
        if (isCtrlKey && (keyCode === 67 || keyCode === 83 || keyCode === 80)) {

            // Prevent built-in PPTX Editor actions
            args.isHandled = true;

            // Prevent browser default actions
            args.event.preventDefault();
        }
    }

    return (
        <PptxEditorComponent
            id="pptxEditor"
            documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx"

            // Removes the Print option from the File menu
            enablePrint={false}

            // Removes the Download/Export option from the File menu
            enableDownload={false}

            // Disables copying through Ribbon UI and context menu
            enableCopy={false}

            // Disables text selection
            enableTextSelection={false}

            // Handles keyboard shortcut customization
            keyDown={onKeyDown}
        >
            <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]} />
        </PptxEditorComponent>
    );
}

export default App;
