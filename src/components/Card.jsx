function Card(props){
    console.log(props);
    return(
        <>
        <div className="box">
            <img src={props.image} alt=""/>
            <h3>{props.name}</h3>
            <h2>{props.price}</h2>
        </div>
        </>
    )
}
export default Card;