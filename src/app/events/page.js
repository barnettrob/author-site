import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { getEvents } from "../../lib/contentful";

export const revalidate = 3600;

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <h1 className="h3 mb-4">Events</h1>
      <div className="events">
        {events.length === 0 && (
          <div>There are no events at this time. Please check back soon.</div>
        )}
        {events.map(event => {
          const date = new Date(event.dateTime).toLocaleString("en-US", {
            timeZone: "America/New_York",
            dateStyle: "full",
            timeStyle: "short",
          }).replace(" Eastern Daylight Time", "");

          return (
            <div className="container" key={event.id}>
              <div className="title h5">{event.title}</div>
              <div className="location fs-6">
                <span className="text-uppercase fw-bold">Location: </span>
                <span className="address">
                  {event.addressLink ? (
                    <a href={event.addressLink}>{event.address}</a>
                  ) : event.address}
                </span>
              </div>
              <div className="date-time fs-6">
                <span className="text-uppercase fw-bold">Date &amp; Time: </span>
                <span className="time">{date}</span>
              </div>
              <div className="description py-3 fs-6">
                {documentToReactComponents(event.description)}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
