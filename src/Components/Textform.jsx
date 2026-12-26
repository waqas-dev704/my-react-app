
import { useState } from 'react';
const Textform = (props) => {

        const [text , setText] = useState('enter your text')
       const handleUpclick = ()=>{
        console.log ("lololo")
        let newText = text.toUpperCase()
        setText(newText)
        props.showAlert ("convert to uppercase " , " success")
       }
       const handleextraspaces = ()=>{
        let newText= text.split (/[ ]+/)
          setText(newText.join(" "))
              props.showAlert ("remove extra spaces " , " success")
       }
       const handleclear = () => {
        let newText = ("")
        setText (newText)
                props.showAlert ("Clear the text " , " success")
       }
        const handleOnChange = (event)=>{
        console.log ("lopo")
        setText(event.target.value)       }
      return (
        <>
        <div className='container '   style={{color :props.mood === 'dark' ? 'white' : 'black'}}>
          <h1>{props.heading} </h1>
          <div className="mb-3">
            <textarea 
              className="form-control" id="myBox" onChange={handleOnChange}   style={{backgroundColor :props.mood === 'dark' ? 'grey' : 'white' , color :props.mood === 'dark' ? 'white' : 'black'}}value = {text}rows="8" ></textarea>
          </div>
     <div className="d-flex gap-2 flex-wrap">
  <button className="btn btn-primary" onClick={handleUpclick}>
    convert to upper case
  </button>
  <button className="btn btn-primary" onClick={handleextraspaces}>
    remove extra spaces
  </button>
  <button className="btn btn-primary" onClick={handleclear}>
    Clear text
  </button>
</div>

        </div>
        <div className="container m-5" style={{color :props.mood === 'dark' ? 'white' : 'black'}}>
            <h1>your text summary</h1>
            <p>{text.split(" ").length}  words and charater are {text.length}</p>
            <p>{0.008*text.split(" ").length} times to reads this paragraphs</p>
            <h1>preview</h1>
            <h2>{text.lenght>0?text:"enter something to pre view it"}</h2>
        </div>
        </>
      );
    };
   
export default Textform