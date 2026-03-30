import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Scale, X, MapPin, CheckCircle, XCircle } from 'lucide-react';
import { GymContext } from '../context/GymContext';

const Compare = () => {
  const { compareList, toggleCompare, allGyms } = useContext(GymContext);

  // Determine master list of all unique facilities across selected gyms
  const allFacilities = Array.from(new Set(
    compareList.flatMap(gym => gym.facilities)
  ));

  if (compareList.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center h-[70vh] flex flex-col justify-center items-center">
        <Scale size={64} className="text-[var(--color-border)] mb-6" />
        <h2 className="text-3xl font-bold text-white mb-4">Nothing to Compare</h2>
        <p className="text-[var(--color-text-muted)] mb-8 max-w-md">Add up to 4 gyms to your comparison list to see how they stack up side-by-side against each other.</p>
        <Link to="/gyms" className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg font-medium hover:bg-[var(--color-primary-focus)] transition-colors inline-flex items-center gap-2">
           Browse Gyms Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 min-h-screen max-w-7xl">
       <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Compare Gyms</h1>
          <p className="text-[var(--color-text-muted)] text-lg">Detailed breakdown to help you find your perfect fit.</p>
       </div>

       <div className="overflow-x-auto pb-8 snap-x border border-[var(--color-border)] rounded-2xl bg-[var(--color-card)]/50">
          <table className="w-full text-left border-collapse min-w-[800px]">
            {/* Headers row with Images & Names */}
            <thead>
               <tr>
                 <th className="p-6 border-b border-r border-[var(--color-border)] w-1/5 bg-[var(--color-card)] sticky left-0 z-20 align-bottom">
                    <span className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-widest">Parameters</span>
                 </th>
                 
                 {compareList.map(gym => (
                   <th key={gym.id} className="p-6 border-b border-[var(--color-border)] w-1/4 align-top snap-start relative bg-[var(--color-card)]">
                     <button 
                       onClick={() => toggleCompare(gym)}
                       className="absolute top-4 right-4 text-[var(--color-text-muted)] hover:text-red-500 bg-[var(--color-darker)] p-1.5 rounded-full transition-colors z-10"
                       title="Remove from compare"
                     >
                       <X size={16} />
                     </button>
                     
                     <div className="h-32 rounded-xl border border-[var(--color-border)] overflow-hidden mb-4 relative">
                        <img src={gym.image} className="w-full h-full object-cover" alt={gym.name} />
                     </div>
                     <h3 className="text-xl font-bold text-white mb-1">{gym.name}</h3>
                     <div className="text-[var(--color-text-muted)] font-medium text-sm flex items-center gap-1">
                        <MapPin size={14} className="text-[var(--color-primary)]" /> {gym.location}
                     </div>
                   </th>
                 ))}
               </tr>
            </thead>

            <tbody className="divide-y divide-[var(--color-border)]">
               
               {/* Pricing */}
               <tr>
                 <td className="p-6 font-bold text-white border-r border-[var(--color-border)] bg-[var(--color-card)] sticky left-0 z-10">
                   Monthly Fee
                 </td>
                 {compareList.map(gym => (
                   <td key={gym.id} className="p-6">
                     <span className="text-2xl font-bold text-[var(--color-primary)]">${gym.price}</span>
                   </td>
                 ))}
               </tr>

               {/* Ratings */}
               <tr>
                 <td className="p-6 font-bold text-white border-r border-[var(--color-border)] bg-[var(--color-card)] sticky left-0 z-10">
                   User Rating
                 </td>
                 {compareList.map(gym => (
                   <td key={gym.id} className="p-6">
                     <span className="text-lg font-bold text-yellow-400">{gym.rating} ★</span>
                   </td>
                 ))}
               </tr>

               {/* Timings */}
               <tr>
                 <td className="p-6 font-bold text-white border-r border-[var(--color-border)] bg-[var(--color-card)] sticky left-0 z-10">
                   Opening Hours
                 </td>
                 {compareList.map(gym => (
                   <td key={gym.id} className="p-6 font-medium text-[var(--color-text-muted)]">
                     {gym.timings}
                   </td>
                 ))}
               </tr>

               {/* Facilities Matrix */}
               <tr className="bg-[var(--color-darker)]">
                 <td colSpan={compareList.length + 1} className="p-4 text-center text-sm font-bold text-[var(--color-primary)] tracking-widest uppercase">
                   Facilities Checklist
                 </td>
               </tr>

               {allFacilities.map((facility, idx) => (
                 <tr key={idx} className="hover:bg-[var(--color-dark)]/50 transition-colors">
                   <td className="p-6 font-medium text-white border-r border-[var(--color-border)] bg-[var(--color-card)] sticky left-0 z-10">
                     {facility}
                   </td>
                   {compareList.map(gym => {
                     const hasFacility = gym.facilities.includes(facility);
                     return (
                       <td key={gym.id} className="p-6 text-center shadow-inner">
                         {hasFacility 
                           ? <CheckCircle className="text-green-500 mx-auto" size={24} /> 
                           : <XCircle className="text-[var(--color-border)] mx-auto opacity-50" size={24} />
                         }
                       </td>
                     );
                   })}
                 </tr>
               ))}
               
               {/* Actions */}
               <tr>
                 <td className="p-6 border-r border-[var(--color-border)] bg-[var(--color-card)] sticky left-0 z-10"></td>
                 {compareList.map(gym => (
                   <td key={`btn-${gym.id}`} className="p-6">
                      <Link 
                        to={`/gyms/${gym.id}`}
                        className="w-full block text-center bg-white text-black py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors text-sm"
                      >
                         View Details
                      </Link>
                   </td>
                 ))}
               </tr>

            </tbody>
          </table>
       </div>
    </div>
  );
};

export default Compare;
