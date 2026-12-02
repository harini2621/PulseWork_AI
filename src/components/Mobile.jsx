import Card from "./Card";

function Mobile(){
    return(
        <>
            <h1>Mobiles</h1>

            <div className="cont">
                <Card
                    name="Motorola"
                    image="https://motorolain.vtexassets.com/arquivos/ids/162469-800-auto?width=800&height=auto&aspect=true"
                    price="$23199"
                />

                <Card
                    name="Redmi"
                    image="https://i02.appmifile.com/mi-com-product/fly-birds/redmi-note-14/PC/redmi-note-14-pc1.webp"
                    price="$25000"
                />

                <Card
                    name="Galaxy"
                    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUrey7MNIBZzZ1erwxwAI8uUpjStJg9o9PxoyLklk3HQ&s=10"
                    price="$15000"
                />
            </div>
        </>
    )
}

export default Mobile;