export default function Information(){
    function selected(e){
      if(e.targed.value ==='grad'){
         
      }
    }

    return(
        <div>
        <h1>User Information</h1>
        <label>Name</label>
        <input type="text" name="name">
        </input>
        <label>email</label>
        <input type="email" name="email">
        </input>

        <select>
        <option value="grad" onChange={selected}>Graduate</option>
        <option value="pg" onChange={selected}>PG-graduate</option>
         <option value="ug" onChange={selected}>Under-graduate</option>
        </select>
        </div>
    )
}