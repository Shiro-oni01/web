import styles from './main.module.css'
import momo  from '../assets//MainIMAGE.png'

function Title(){
    return(
        <>
        <div className={styles.container} style={{backgroundImage: `url(${momo})`}}>
            <p>Watch and interact with <br/> your favourite musicians <br/> Live from their studio.</p>
        </div>
        </>
    )
}
export default Title