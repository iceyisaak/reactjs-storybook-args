import SimpleButton from "../components/SimpleButton";

export default {
  title: "SimpleButton",
  component: SimpleButton,
};

export const Primary = {
  args: {
    primary: true,
    label: "SimpleButton",
    onClick: () => console.log("You clicked me"),
  },
};
