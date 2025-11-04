import { Press_Start_2P, Warnes } from 'next/font/google'
 
const warnes = Warnes({
    subsets: ['latin'],
    weight: '400'
})

const pressStart2P = Press_Start_2P({
    subsets: ['latin'],
    weight: '400'
})

export default function Page() {
  return (
    <div className="page">
        <div className="topBar">
            <h1 className={`${warnes.className} neonText header`}>ARCADE</h1>
        </div>
      <div className={`${pressStart2P.className} content`}>
        <div className="sidebar">
            <div className="scoreBoard">
                <h3>High Score</h3>
                <div className="scoreCard">
                    <span className="player">ArToX</span>
                    <span className="score">99,081</span>
                </div>
                <div className="scoreCard">
                    <span className="player">HOM817</span>
                    <span className="score">91,578</span>
                </div>
                <div className="scoreCard">
                    <span className="player">Wesk84</span>
                    <span className="score">89,404</span>
                </div>
                <div className="scoreCard">
                    <span className="player">GRIF3N</span>
                    <span className="score">82,902</span>
                </div>
                <div className="scoreCard">
                    <span className="player">ASS123</span>
                    <span className="score">79,950</span>
                </div>
                <div className="scoreCard">
                    <span className="player">Jimoty</span>
                    <span className="score">76,003</span>
                </div>
            </div>
            {/* <div className="loginCard">
                <h3>Login</h3>
                <input type="text" placeholder="Username" />
                <input type="password" placeholder="Password" />
                <button className={`${pressStart2P.className} loginBtn neonBorder`}>Login</button>
            </div> */}
        </div>
        <div className="screenCenter neonBorder"></div>
        <div className="sidebar">
            <div className="controls">
                <h3>Controls</h3>
            </div>
        </div>
      </div>
      
    </div>
  )
}