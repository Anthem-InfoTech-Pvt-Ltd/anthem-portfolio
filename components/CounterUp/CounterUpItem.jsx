import PropTypes from "prop-types";
import AnimatedNumber from "./AnimatedNumber";

const CounterUpItem = ({ data }) => {
  return (
    <div className="funfact">
      <div className="number">
        <AnimatedNumber end={data.number} />
      </div>
      <h2 className="text">{data.text}</h2>
    </div>
  );
};

CounterUpItem.propTypes = {
  data: PropTypes.shape({
    number: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
  }),
};

export default CounterUpItem;
