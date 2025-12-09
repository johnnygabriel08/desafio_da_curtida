import { useState } from "react"
import Like from "../../assets/icones/Like.svg"
import Post from "../../assets/foto/foto_perfil.webp"
import "./Post.css"


export default function InputStatus(){
    const [lista, setLista] = useState([])
    const [variavel, Setvariavel] = useState(["Texto"])
    const [like, setLike] = useState(0)

    function adicionaItens(){
        let data = document.getElementById("input_btn").value
        setLista([...lista,data])
        document.getElementById("input_btn").value = ""
    }

    function adicionaLike(){
        if (like == 0){
            setLike(1)
        }
        else setLike(0)
    }

    
    return (
        <div className="post-card"> 
            <div className="post-content">
                <img src={Post} alt="" className="post-media-image"/>
                <div>
                    <div className="flex post-actions"> 
                        <button onClick={adicionaLike} className="like-button"> 
                            <img className="icon" src={Like} alt="like" />
                        </button>
                        
                        <p style={{color:'black'}} className="like-count">{like}</p> 
                    </div>
                </div>
                
                <div style={{display:'flex', flexDirection:'column'}} className="comment-section">
                    {
                        lista.map((item=>{
                           return <p style={{color:'black'}} className="comment-text">{item}</p> 
                        }))
                    }
                </div>
                
                <div className="flex comment-input-area"> 
                    <input type="text" id="input_btn" placeholder="Deixe um comentario" className="input-field"/>
                    <button onClick={adicionaItens} className="send-button">Enviar</button> 
                </div>
            </div>
        </div>
    )
}