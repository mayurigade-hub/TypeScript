interface ChaiCardProps {
    name: string;
    price: number;
    isSpecial: boolean;
}

export function ChaiCard ( {name, price, isSpecial} : ChaiCardProps ) {
    return (
        <>
            <article>
                <h2>{name}</h2>
                <p>Price: ${price}</p>
                {isSpecial && <p>This is a special offer!</p>}
            </article>
        </>
    )
}