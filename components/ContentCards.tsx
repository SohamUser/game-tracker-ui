import FeaturesCard from "./FeaturesCard"

const ContentCards = () => {
    const cardItems = [
      {
        id: 1,
        header: "Track Games",
        content: "Automatically track discounts and updates.",
        footer: "Real-time sync",
        image: "https://imgs.search.brave.com/AMdsw0hPmnPNe3YLKCbzHLV-WMSIKdkfYE-DXGJgK3U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnl0/aW1nLmNvbS92aV93/ZWJwL0Vhd3RJdV9S/bnRFL21heHJlc2Rl/ZmF1bHQud2VicA",
      },
      {
        id: 2,
        header: "Wishlist Alerts",
        content: "Get notified when your wishlist games drop in price.",
        footer: "Customizable alerts",
        image: "https://imgs.search.brave.com/3_oVg9tA1zXNPMaMuDYZ1jzlumAUtMoVqiRVwj-a1-c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bWVkaWEuYW1wbGll/bmNlLm5ldC9pL2Zy/YXNlcnNkZXYvZ2Ft/ZS1kZXNrdG9wLTJ4/MS1sZWdvP2ZtdD1h/dXRvJnVwc2NhbGU9/ZmFsc2Umdz05OTEm/aD00OTYmc209YyYk/aC10dGwk",
      },
      {
        id: 3,
        header: "Track-record of all games",
        content: "You can view all your games price records from this page",
        footer: "Cross-platform",
        image: "https://imgs.search.brave.com/xlJVzd8KNAhQG67ZYYt0K1hMpbP_pC8XfjVbjHe-dsA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMtcHJkLmlnbmlt/Z3MuY29tLzIwMjUv/MDUvMDcvcm9ja3N0/YXItdGllci1iYW5u/ZXItMTc0NjYxNTg5/NDI0OC5qcGc_d2lk/dGg9Mzg0MA",
      },
    ]
  
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 sm:px-6 md:px-10 py-10">
        {cardItems.map((item) => (
          <div key={item.id}>
            <FeaturesCard
              header={item.header}
              content={item.content}
              footer={item.footer}
              image={item.image}
            />
          </div>
        ))}
      </div>
    )
  }
  
  export default ContentCards
  