import { useMeetingListTemplate } from "./useMeetingListTemplate";
import styles from "./style.module.css";
import { Controller } from "react-hook-form";
import { BaseLayout } from "../../../../shared/components/layouts";
import { HeaderRowSection, InputFormSection } from "../../../../shared/components/ui";
import { MeetingList } from "../MeetingList/MeetingList";

export const MeetingListTemplate = () => {
    const { control, showMeetingList, handleDeleteMeeting } = useMeetingListTemplate();

    return (
        <BaseLayout title={"Meeting List"}>
            <div className={styles.container}>
                {/* Meeting検索フォーム */}
                <div className={styles.area}>
                    <Controller
                        name="keyword"
                        render={({ field }) => (
                            <InputFormSection placeholder={"Search Keyword"} {...field} />
                        )}
                        control={control}
                    />
                </div>
                {/* Meeting表題部分 */}
                <div className={styles.area}>
                    <HeaderRowSection />
                </div>
                {/* Meetingリスト一覧表示 */}
                <div className={styles.area}>
                    {showMeetingList.length > 0 && (
                        <MeetingList meetingList={showMeetingList} onDeleteMeeting={handleDeleteMeeting} />
                    )}
                </div>
            </div>
        </BaseLayout>
    );
};