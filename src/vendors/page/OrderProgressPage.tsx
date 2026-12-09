import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router"
import { getOrder } from "../../customers/actions/get-order.action";
import type { Order, Status } from "../interfaces/order.interfaces";
import { CardOrder } from "../components/CardOrder";
import { CardStatus } from "../components/CardStatus";
import { CardItemsOrdered } from "../components/CardItemsOrdered";
import { toast } from "sonner";
import { updateOrder } from "../../customers/actions/update-order.action";
import { SpinButton } from "../../components/ui/SpinButton";

function getStepOrder(status: Status) {
  switch (status) {
    case 'ORDERED':
      return 1;
      break;
    case 'READY_FOR_PICKUP':
      return 2;
      break;
    case 'HANDED_OVER':
      return 3;
      break;
  }
}

export const OrderProgressPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState<Order>();
  let navigate = useNavigate();

  useEffect(() => {
    async function getOrderById() {
      try {
        const data = await getOrder(id!);
        setOrder(data);
      } catch (error) {
       console.log(error);
       toast('Error getting order!'); 
      }
    }
    getOrderById();
  },[id]);

  const handleStatus = async (status: Status) => {

    try {
      const data = await updateOrder(id!, status);
      console.log(data);
      toast(`Order ${data.id.slice(-5) } updated!`);
    } catch (error) {
      console.log(error);
      toast.error('Error updating order!');
    }
    console.log(status);

  }

  const handleBack = () => {
    console.log('handleback');
    navigate('/vendor/orders');
  }

  return (
      <div
        className="flex flex-col w-full px-gutter md:px-lg py-lg max-w-container-max mx-auto gap-xl"
      >
        { !order && <SpinButton/>}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-lg relative">
          <div className="col-span-1 md:col-span-4 flex flex-col gap-md sticky top-[120px] self-start z-10">
            <div className="flex items-center gap-sm">
              <button
                onClick={ () => handleBack() } 
                className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors group cursor-pointer">
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors"
                  >arrow_back</span
                >
              </button>
              <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest"
                >Back to Orders</span
              >
            </div>
            { order && <CardOrder id={ order.id } date={ new Date(order.createdAt).toDateString() } customer= { order.customerEmail }/>
            }
          </div>
          <div className="col-span-1 md:col-span-8 flex flex-col gap-xl">
            {
              order && <CardStatus stepCurrent={ getStepOrder(order.status) } onHandleStatus={ handleStatus }/>
            }
            {
              order && <CardItemsOrdered quantity= {order.quantity} image = {order.mealPost.images[0].imageUrl } title = { order.mealPost.title } price={ order.mealPost.price }/>
            }
          </div>
        </div>
      </div>
  )
}
