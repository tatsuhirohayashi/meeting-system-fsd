import type { ComponentProps, FC } from "react";
import styles from "./style.module.css";
import { InputForm } from "../InputForm/InputForm";

type InputFormSectionProps = ComponentProps<"input"> & {
    errorMessage?: string;
    label?: string;
};

export const InputFormSection: FC<InputFormSectionProps> = (props) => (
    <>
        <p className={styles.item}>{props.label}</p>
        <InputForm placeholder={"Title"} {...props} />
        {props?.errorMessage && (
            <p className={styles.error}>{props.errorMessage}</p>
        )}
    </>
);