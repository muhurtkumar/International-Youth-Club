import PaymentMethods from "../components/Payment/PaymentMethods";
import PaymentSchedule from "../components/Payment/PaymentSchedule";
import PaymentSecurity from "../components/Payment/PaymentSecurity";
import PaymentsHero from "../components/Payment/PaymentsHero";

export default function Careers() {
  return (
    <>
      <PaymentsHero />
      <PaymentMethods />
      <PaymentSchedule />
      <PaymentSecurity />
    </>
  );
}