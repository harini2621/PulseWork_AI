import Card from "./Card";

function Watches(){
    return(
        <>
        <h1>Watches</h1>
        <div className="cont">
        <Card name="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm2Z3Y9XPXtCsxY341pWRaMDPlRWPU6YdU07DOizISaA&s" price="$2999"/>
        <Card name="Timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9mHQrkqCt4-1yYsn9-GS-h1zfzY7h21LUdjrPlaXtxA&s=10" price="$1499"/>
        <Card name="Carlington" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSImqaVUvVhf9DOSw7wT_oQVkcG2Wb0rkqhSOtFYjGzvQ&s=10" price="$1199"/>
        </div>
        </>
    )
}
export default Watches;