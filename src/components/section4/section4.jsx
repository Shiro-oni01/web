import styles from './Section4.module.css'
import bgImage from '../assets/card1.png'
import bgImage1 from '../assets/card2.png'
import bgImage2 from '../assets/card3.png'
import bgImage3 from '../assets/left.png'
import bgImage4 from '../assets/right.png'

function Section4(){
    return(
        <>
        <div className={styles.container}>

            <div className={styles.div}>
                <h1>What artists did on Echio</h1>        
            </div>
            
        <div className={styles.cards}>
                <div className={styles.card1} style={{backgroundImage: `url(${bgImage})`}}>
                    <h1>Workshops</h1>
                    <p>DJ Tennis & Joseph Ashworth gave us tips on how to find the core elements of a track.</p>
                </div>
            
                <div className={styles.card2}  style={{backgroundImage: `url(${bgImage1})`}}>
                    <h1>Listening sessions</h1>
                    <p>Marina Trench dug through the records of a vinyl collector whose identity was kept secret.</p>
                </div>

                <div className={styles.card3} style={{backgroundImage: `url(${bgImage2})`}}>
                    <h1>Masterclasses</h1>
                    <p>NSDOS did a masterclass on <br
                    /> Creative Coding approach of music composition.</p>
                </div>
            </div>
            
            <div className={styles.directions}>
                <div className={styles.back}>
                <div className={styles.left}>
                    <img src={bgImage3} alt="" />
                </div>
                
                <div className={styles.right}>
                    <img src={bgImage4} alt="" />
                </div>
                </div>

            </div>
        </div>
        </>
    )
}
export default Section4