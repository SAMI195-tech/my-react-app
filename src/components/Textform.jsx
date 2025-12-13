import React, {useState} from 'react'
import { capitalizeAfterFullStop } from './capitalized';

export default function Textform(props) {
    
    const [text, setText] = useState("");

      const clearExtra = () => {
        let newText = text.replace(/\s+/g, " ")
        setText(newText)
        props.showAlert('Extra spaces are removed!', 'success');
    }

     const clearText = () => {
        setText("")
        props.showAlert('Text cleared!', 'success');
    }

    const handleclik = () => {
        let newtext = text.toUpperCase();
        setText(newtext)
        props.showAlert('Converted to uppercase!', 'success');
    }

    const changeText = (event) => {
        setText(event.target.value)
    }

    const handlecheck = () => {
        let newtext = text.toLowerCase();
        setText(newtext)
        props.showAlert('Converted to lowercase!', 'success');
    }
    const handleCapitalize = () => {
        const newText = capitalizeAfterFullStop(text);
        setText(newText);
    }
    
    const handcopy = () => {
        navigator.clipboard.writeText(text);
        document.getSelection().removeAllRanges();
        props.showAlert('Copied to clipboard!', 'success');
    }

  return (
      <>  
      <div className="container text-centre my-4" style={{color : props.mode === 'dark' ? 'white' : 'black'}}>
      <h1>{props.heading}</h1>
      <div className="mb-3 my-3">
              <textarea className="form-control" value={text} onChange={changeText} style={{backgroundColor : props.mode === 'light' ? 'white' : 'black', color : props.mode === 'light' ? 'black' : 'white'}}id="exampleFormControlTextarea1" rows="8"></textarea>
              <button disabled={text.length === 0} className="btn btn-secondary my-3" onClick={handleclik}>Convert to Uppercase</button>
              <button disabled={text.length === 0}  className="btn btn-secondary my-3 mx-3" onClick={handlecheck}>Convert to Lowercase</button>
              <button disabled={text.length === 0} className="btn btn-secondary my-3 mx-1" onClick={handleCapitalize}>Captalized</button>
              <button disabled={text.length === 0} className="btn btn-secondary my-3 mx-3" onClick={handcopy}>Copy to Clipboard</button>
              <button disabled={text.length === 0} className="btn btn-secondary my-2" onClick={clearText}>Clear</button>
              <button disabled={text.length === 0} className="btn btn-secondary my-2 mx-3" onClick={clearExtra}>Remove extra spaces</button>
          </div>
          <div className="container my-3 "></div>
        <h3>Your text summary</h3>
        <p>{text.trim().split(/\s+/).filter(Boolean).length} Words and {text.length} Characters</p>
        <p>Time for read {0.008 * text.split(/\s+/).filter(Boolean).length} minutes</p>
        <h3>Preview</h3>
        <p>{text.length>0?text:'Nothing to preview'}</p>
        </div>
          </>
  )
}

  