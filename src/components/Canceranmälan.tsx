type CanceranmälanProps = {
  datum: string;
  högstaEcog: number | null;
};
export const Canceranmälan = ({ datum, högstaEcog }: CanceranmälanProps) => {
  return (
    <div className="align-center">
      <h1>Diagnosdatum: {datum}</h1>
      <h1>Högsta ECOG: {högstaEcog}</h1>
    </div>
  );
};
