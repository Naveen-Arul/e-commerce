import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import orderSuccessImg from "@/assets/order-success.png";

const OrderSuccess = () => {
  return (
    <div className="container mx-auto px-4 py-20 text-center max-w-md">
      <img src={orderSuccessImg} alt="Order confirmed" className="mx-auto w-40 mb-6" />
      <div className="flex items-center justify-center gap-2 mb-4">
        <CheckCircle className="h-8 w-8 text-success" />
        <h1 className="text-2xl font-bold">Order Placed!</h1>
      </div>
      <p className="text-muted-foreground">
        Your order has been placed successfully. You will receive a confirmation shortly.
      </p>
      <p className="text-sm text-muted-foreground mt-2">
        Order ID: #SB{Math.random().toString(36).substring(2, 8).toUpperCase()}
      </p>
      <Link
        to="/"
        className="inline-block mt-6 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccess;
