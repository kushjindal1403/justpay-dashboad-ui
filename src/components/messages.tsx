import Activity from "../molecules/activity";
import Contact from "../molecules/contacts";
import Notification from "../molecules/notifications";

const Messages = () => {
    return(
        <div className=" mx-auto flex flex-col gap-5">
            <Notification/>
            <Activity/>
            <Contact/>
        </div>
    )
}
export default Messages;