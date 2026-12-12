"use client";
import { RiImageAddLine } from "react-icons/ri";
import Image from "next/image";
import { IoCloseOutline } from "react-icons/io5";

const ImageUpload = ({ register, stateFunction, error, error_message, stateVariable, htmlFor, id }) => {
  return (
    <section>
      <div className="bg-[var(--color-card-bg)] p-4 w-[80%] text-center cursor-pointer hover:shadow-md hover:shadow-black/50">
        <label htmlFor={htmlFor}>
          {stateVariable ? (
            <>
              <div className="relative">
                <Image src={URL.createObjectURL(stateVariable)} alt="Preview" className="w-20 h-20 object-cover mx-auto" width={40} height={40} />
                <button
                  className="w-5 h-5 mx-auto absolute top-0 right-0 z-10 cursor-pointer"
                  type="button"
                  onClick={() => {
                    stateFunction(null);
                  }}
                >
                  {" "}
                  <IoCloseOutline />{" "}
                </button>
              </div>
              {stateVariable.name}
            </>
          ) : (
            <>
              <div className="cursor-pointer">
                <RiImageAddLine className="w-20 h-20 mx-auto" /> Vælg billede
              </div>
            </>
          )}
        </label>
      </div>
      <input
        {...register(id, {
          onChange: (e) => {
            stateFunction(e.target.files[0]);
          },
        })}
        type="file"
        accept="image/*"
        id={id}
        hidden
      />
      {error && <p>{error_message}</p>}
    </section>
  );
};

export default ImageUpload;
