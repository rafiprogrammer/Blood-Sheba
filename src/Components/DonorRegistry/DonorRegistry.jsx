import { useForm } from "react-hook-form";

const DonorRegistry = ({divisions, BloodGroups, donors, setDonors}) => {
     const {
    register,
    handleSubmit,
  } = useForm()

  const onSubmit = (data) =>{
    const donor = {
        ...data,
        id: `DN-${donors.length + 1}`,
        available: true,
    }
    setDonors([donor,...donors])
    console.log(donor)
  }
  

    return (
         <div className='bg-slate-900 p-6 rounded-2xl'>
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-6">
                    <input type="text" className="input bg-gray-600 w-10/12 mx-auto outline-white" {...register("name")} placeholder="type your name" />
                    <select defaultValue="defaults" {...register("bloodGroup")} className="select bg-gray-600 w-10/12 mx-auto">
                        <option value={"defaults"} disabled={true}>Select Blood Group</option>
                        {
                            BloodGroups.map((bloodG, ind) => <option key={ind}>{bloodG}</option>)
                        }    
                    </select>     

                    <select defaultValue="default" {...register("division")} className="select bg-gray-600 w-10/12 mx-auto">
                        <option value={"default"} disabled={true}>Select your Division</option>
                        {
                            divisions.map((division, ind) => <option key={ind}>{division}</option>)
                        }                       
                    </select>     
                    <input type="text" className="input bg-gray-600 w-10/12 mx-auto outline-white" {...register("phoneNumber")} placeholder="type your number" />
                    <button className="btn bg-primary border-none col-span-2 w-11/12 mx-auto text-white">Submit</button>
            </form>
        </div>
    );
};

export default DonorRegistry;