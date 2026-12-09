const UploadColor = () => {
    return ( 
        <section>
            <h1>Upload farve</h1>
            <form>
                <input
                placeholder="Farvenavn"
                 type="text"
                 name="color"
                />
                  <input
                  placeholder="Farvekode"
                 type="number"
                 name="number"
                /> 
                <input
                  placeholder="Lager"
                 type="number"
                 name="inventory"
                />
                 <input
                  placeholder="Status"
                 type="number"
                 name="status"
                />
                 <input
                  placeholder="Publish"
                 type="number"
                 name="publish"
                />
                 <input
                  placeholder="Forventet lager"
                 type="number"
                 name="expected_inventory"
                />
                 <input
                  placeholder="Forventet leveringsdato"
                 type="number"
                 name="expected_inventory_date"
                />
                <input
                type="file"
                accept="image/*"
                name="image_full"
                />
                 <input
                type="file"
                accept="image/*"
                name="image_color"
                />
            </form>
        </section>
     );
}
 
export default UploadColor;