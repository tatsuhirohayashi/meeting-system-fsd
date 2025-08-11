import { BaseLayout } from "../../../../shared/components/layouts";
import { InputFormSection, TextAreaSection } from "../../../../shared/components/ui";
import styles from "./style.module.css";
import { useMeetingDetailTemplate } from "./useMeetingDetailTemplate";

export const MeetingDetailTemplate = () => {
    const { meeting } = useMeetingDetailTemplate();

    return (
        <BaseLayout title={"Meeting Detail"}>
            {!!meeting && (
                <div className={styles.container}>
                    <div className={styles.area}>
                        <InputFormSection disabled label={`申込日`} value={meeting.applicationDate} placeholder={"申込日"} />
                    </div>
                    <div className={styles.area}>
                        <InputFormSection disabled label={`申込者`} value={meeting.applicant} placeholder={"申込者"} />
                    </div>
                    <div className={styles.area}>
                        <InputFormSection disabled label={`相談概要`} value={meeting.consultationContent} placeholder={"相談概要"} />
                    </div>
                    <div className={styles.area}>
                        <TextAreaSection label={`相談内容`} value={meeting.consultationOverview} placeholder={"相談内容"} />
                    </div>
                </div>
            )}
        </BaseLayout>
    );
};