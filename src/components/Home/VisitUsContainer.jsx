import Image from "next/image";

const VisitUsContainer = () => {
  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12 row-start-1 md:col-span-10 md:col-start-5">
        <Image src="/assets/Visit_us.jpg" width={1500} height={1500} alt="En billedeserie med billeder fra Uldstedet" className="w-full h-full object-cover" />
      </div>

      <div className="col-span-12 col-start-1 row-start-2 z-10 mx-4 -mt-8 md:mt-0 md:mx-0 md:col-span-6 md:col-start-1 md:row-start-1 self-center">
        <div className="primaryBackground flex flex-col gap-[var(--spacing-sm)] p-6 w-full rounded-md md:w-3/4">
          <h1 className="text-center">Besøg os</h1>

          <ul className="text-[length:var(--step-p)] text-center flex flex-col gap-[var(--spacing-xs)]">
            <li>Mandag: 10-18</li>
            <li>Tirsdag: 10-18</li>
            <li>Onsdag: 10-18</li>
            <li>Torsdag: 10-18</li>
            <li>Fredag: 10-18</li>
            <li>Lørdag: 10-16</li>
          </ul>
          <div>
          <p className="text-center">Vendersgade 3</p>
          <p className="text-center">1363 København K</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitUsContainer;
