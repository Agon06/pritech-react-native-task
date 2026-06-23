import { ReactNode } from "react";
import { Pressable, Text } from "react-native";

type ButtonProps = {
  title: string;
  onPress: () => void;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "outline";
  disabled?: boolean;
};

export const Button = ({
  title,
  onPress,
  icon,
  variant = "primary",
  disabled = false
}: ButtonProps) => {
  const variantClasses = {
    primary: "bg-blue-600",
    secondary: "bg-slate-900",
    danger: "bg-rose-600",
    outline: "border border-slate-200 bg-white"
  };

  const textClasses = {
    primary: "text-white",
    secondary: "text-white",
    danger: "text-white",
    outline: "text-slate-900"
  };

  return (
    <Pressable
      className={`flex-row items-center justify-center rounded-2xl px-4 py-3 ${
        variantClasses[variant]
      } ${disabled ? "opacity-50" : ""}`}
      disabled={disabled}
      onPress={onPress}
    >
      {icon}
      <Text
        className={`text-sm font-semibold ${textClasses[variant]} ${
          icon ? "ml-2" : ""
        }`}
      >
        {title}
      </Text>
    </Pressable>
  );
};
