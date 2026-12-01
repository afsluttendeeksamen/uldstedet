const Banner = () => {
    return ( 
        <div className="bg-[var(--color-card-bg)] grid grid-cols-1 md:grid-cols-3 mx-auto text-center p-1">
            <p className="hidden md:block">Fri fragt på ordre over 500 DKK</p>
            <p className="hidden md:block">1 - 5 dags levering</p>
            <p>Tlf. +45 45 88 10 88</p>
        </div>
     );
}
 
export default Banner;