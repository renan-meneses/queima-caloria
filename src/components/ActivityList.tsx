import { Activity } from "../types"
import {categories} from "../data/categories"
import { useMemo, Dispatch } from "react"
import { PencilIcon, ArchiveBoxXMarkIcon } from '@heroicons/react/24/outline'
import { ActivityActions } from "../reducers/activityReducer"

type ActivityListProps ={
    activities: Activity[]
    dispatch: Dispatch<ActivityActions>
}

export default function ActivityList({activities, dispatch} : ActivityListProps) {
    
    const categoryName = useMemo(() => (category : Activity['category']) => categories.map(cat => cat.id === category ? cat.name : ''), [activities])
    
    const isEmptyActivities = useMemo(()=> activities.length === 0,[activities])
    const categoryColors = {
      1: "bg-gray-500",
      2: "bg-blue-500",
      3: "bg-green-500",
      4: "bg-red-500",
    };
    function getCategoryColor(category) {
        switch (category) {
            case 1:
            return "bg-gray-500";
            case 2:
            return "bg-blue-500";
            case 3:
            return "bg-green-500";
            case 4:
            return "bg-red-500";
            default:
            return "bg-gray-400";
        }
        }
  return (
    <>
    <h2 className='text-4xl font-bold text-slate-600 text-center'>Comida e atividades</h2>

    {isEmptyActivities ? <p className="text-center my-5">Não há atividades ainda...</p> :

    activities.map(activity =>(
        <div className="px-5 py-10 bg-white mt-5 flex justify-between shadow" key={activity.id}>
            <div className="space-y-2 relative">
               <p
                className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${getCategoryColor(activity.category)}`}
                >
                {categoryName(activity.category)}
                </p>
                <p className="text-2xl font-bold pt-5">{activity.name}</p>
                <p className="font-black text-4xl text-gray-500">{activity.calories} {''}<span>Calorías</span></p>
            </div>
            <div className="flex gap-5 items-center">
                
                <button onClick={() => dispatch({type: "set-activeId", payload: {id: activity.id}})}>
                    <PencilIcon
                        className="h-8 w-8 text-gray-800"
                    />
                </button>
                <button onClick={() => dispatch({type: "delete-activity", payload: {id: activity.id}})}>
                    <ArchiveBoxXMarkIcon
                        className="h-8 w-8 text-red-500"
                    />
                </button>
            </div>
        </div>
    ))}

    
    </>
  )
} 
