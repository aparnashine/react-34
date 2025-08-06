import style from './css/UserProfile.module.css'
function UserProfile(){
    return(
        <>
         {/* <h1 className={style.heading}>User Profile</h1> */}
        <div className={style.card}>
           
            <img className={style.img} src="i.png" alt="" />
            <div className={style.textWrap} >
                <h4>Anil</h4>
                <p>S/w Developer</p>
            </div>
        </div>
        </>
    )
}

export default UserProfile;