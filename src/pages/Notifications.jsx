import { Bell } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import notifications from "../data/notifications";
import users from "../data/users";
import "../components/Notifications.css";

// Use the first mock user to represent the currently logged-in driver.
const currentUser = users[0];

function Notifications({ role, setRole}) {
    // Show only the static notifications assigned to the mock current user.
    const userNotifications = notifications.filter(
        (notification) => notification.userId === currentUser.userId
    );

    return (
        <div className="notifications-page">
            <Header pageTitle="Notification" role={role} setRole={setRole} />

            <main className="notifications-content">
                <div className="notifications-heading">
                    <Bell size={24} aria-hidden="true" />
                    <div>
                        <h1>Notifications</h1>
                        <p>These are sample notifications and do not update in real time.</p>
                    </div>
                </div>

                {userNotifications.length > 0 ? (
                    <ul className="notification-list">
                        {userNotifications.map((notification) => (
                            <li className="notification-card" key={notification.notificationId}>
                                <Bell className="notification-card-icon" size={20} aria-hidden="true" />
                                <div className="notification-card-content">
                                    <div className="notification-card-heading">
                                        <h2>{notification.title}</h2>
                                        {!notification.isRead && (
                                            <span className="notification-new">New</span>
                                        )}
                                    </div>
                                    <p>{notification.message}</p>
                                    <time>{notification.receivedAt}</time>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="notifications-empty">You have no notifications.</p>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default Notifications;