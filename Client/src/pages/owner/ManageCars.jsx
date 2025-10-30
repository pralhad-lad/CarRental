import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/owner/Title'
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManageCars = () => {

  const { isOwner, axios, currency } = useAppContext();

  const [cars, setCars] = useState([]);

  // Fetch all cars for the owner
  const fetchOwnersCars = async () => {
    try {
      const { data } = await axios.get('/api/owner/cars');
      if (data.success) {
        setCars(data.cars);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Toggle availability of a car
  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post('/api/owner/toggle-car', { carId });
      if (data.success) {
        toast.success(data.message);

        // Immediately update local state so UI changes instantly
        setCars(prevCars =>
          prevCars.map(car =>
            car._id === carId ? { ...car, isAvailable: !car.isAvailable } : car
          )
        );

      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Delete a car
  const deleteCar = async (carId) => {
    try {
      const confirmDelete = window.confirm('Are you sure you want to delete this car?');

      if (!confirmDelete) return null;

      const { data } = await axios.post('/api/owner/delete-car', { carId });
      if (data.success) {
        toast.success(data.message);
        fetchOwnersCars();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isOwner) fetchOwnersCars();
  }, [isOwner]);

  return (
    <div className='px-4 pt-10 md:px-10 w-full'>
      <Title
        title="Manage Cars"
        subTitle="View all listed cars, update their details, or remove them from the booking platform."
      />

      <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>
        <table className='w-full border-collapse text-left text-sm text-gray-600'>
          <thead className='text-gray-500'>
            <tr>
              <th className='p-3 font-medium'>Car</th>
              <th className='p-3 font-medium max-md:hidden'>Category</th>
              <th className='p-3 font-medium'>Price</th>
              <th className='p-3 font-medium max-md:hidden'>Status</th>
              <th className='p-3 font-medium'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {cars.map((car, index) => (
              <tr key={index} className='border-t border-borderColor'>
                <td className='p-3 flex items-center gap-3'>
                  <img
                    src={car.image}
                    alt="img"
                    className='h-12 w-12 aspect-square rounded-md object-cover'
                  />
                  <div className='max-md:hidden'>
                    <p className='font-medium'>{car.brand} {car.model}</p>
                    <p className='text-xs text-gray-500'>
                      {car.seating_capacity} | {car.transmission}
                    </p>
                  </div>
                </td>

                <td className='p-3 max-md:hidden'>{car.category}</td>

                <td className='p-3'>{currency}{car.pricePerDay}</td>

                <td className='p-3 max-md:hidden'>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${car.isAvailable ? 'bg-green-200 text-green-600' : 'bg-red-200 text-red-600'}`}
                  >
                    {car.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </td>

                <td className='p-3'>
                  <div className='flex items-center gap-3'>
                    <img
                      src={car.isAvailable ? assets.eye_close_icon : assets.eye_icon}
                      alt="toggle"
                      className='cursor-pointer'
                      onClick={() => toggleAvailability(car._id)}
                    />
                    <img
                      src={assets.delete_icon}
                      alt="delete"
                      className='cursor-pointer'
                      onClick={() => deleteCar(car._id)}
                    />
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCars;
