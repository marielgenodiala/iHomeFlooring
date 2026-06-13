export default function ShowroomsSection() {
  return (
    <section className="section on-cream">
      <div className="wrap">
        <div className="section-head">
          <div className="sh-left">
            <span className="eyebrow">Come see us</span>
            <h2 className="h2 mt-s">Two Sydney showrooms.</h2>
          </div>
          <p className="muted" style={{ maxWidth: '36ch', margin: 0 }}>
            Touch hundreds of samples in person. No appointment needed.
          </p>
        </div>

        <div className="showroom-cards reveal in">

          {/* Lane Cove */}
          <div className="sr-card">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3315.0697540830006!2d151.1443240890379!3d-33.81051294705547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12af5d07a5601d%3A0xfcbe9799ce975692!2sUnit%208%2F31-33%20Chaplin%20Dr%2C%20Lane%20Cove%20West%20NSW%202066%2C%20Australia!5e0!3m2!1sen!2sus!4v1781332643335!5m2!1sen!2sus"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lane Cove Showroom map"
            />
            <div className="sr-body">
              <h3>Lane Cove Showroom</h3>
              <p className="sr-addr">
                Unit 8/31–33 Chaplin Dr, Lane Cove West NSW 2066<br />
                Servicing Chatswood, Mosman, Artarmon, North Sydney, Gladesville, North Ryde, Roseville,
                Neutral Bay, Killara, Lindfield and surrounds.
              </p>
              <div className="sr-hours">
                <b>Opening hours</b>
                <table>
                  <tbody>
                    <tr><td>Monday – Friday</td><td>9:00am – 5:00pm</td></tr>
                    <tr><td>Saturday</td><td>9:00am – 4:00pm</td></tr>
                    <tr><td>Sunday</td><td>Closed</td></tr>
                  </tbody>
                </table>
              </div>
              <a
                className="btn btn-ghost mt-m"
                href="https://maps.google.com/maps?q=Unit+8/31-33+Chaplin+Dr+Lane+Cove+West+NSW+2066"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: '18px', display: 'inline-flex' }}
              >
                Get directions <span className="arr">→</span>
              </a>
            </div>
          </div>

          {/* Homebush West */}
          <div className="sr-card">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.9444057777714!2d151.0700966!3d-33.865323599999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12bb478b5d0807%3A0xc4d5e209a6659fa0!2s103%20The%20Crescent%2C%20Homebush%20West%20NSW%202140%2C%20Australia!5e0!3m2!1sen!2sph!4v1781332541459!5m2!1sen!2sph"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Homebush West Showroom map"
            />
            <div className="sr-body">
              <h3>Homebush West Showroom</h3>
              <p className="sr-addr">
                103 The Crescent, Homebush West NSW 2140<br />
                Servicing Lidcombe, Burwood, Strathfield, Ashfield, Concord, Drummoyne and surrounds.
              </p>
              <div className="sr-hours">
                <b>Opening hours</b>
                <table>
                  <tbody>
                    <tr><td>Monday – Friday</td><td>9:00am – 5:00pm</td></tr>
                    <tr><td>Saturday</td><td>9:00am – 4:00pm</td></tr>
                    <tr><td>Sunday</td><td>Closed</td></tr>
                  </tbody>
                </table>
              </div>
              <a
                className="btn btn-ghost mt-m"
                href="https://maps.google.com/maps?q=103+The+Crescent+Homebush+West+NSW+2140"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: '18px', display: 'inline-flex' }}
              >
                Get directions <span className="arr">→</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
