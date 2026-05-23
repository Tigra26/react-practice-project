interface ProductsProps {
    name: string;
    imgUrl: string;
    price: number;
}

export default function Product({ name, imgUrl, price}: ProductsProps) {
    return (
        <>
        <h2>{name}</h2>
        <img src={imgUrl} alt={name} width="640"/>
        <p>Price: {price} cretids</p>
        </>
    );
}