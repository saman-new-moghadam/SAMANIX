import UserAnaly from "./user-analys";

export default function Leaderboard() {
  return (
    <div className="mt-9">
      <div className="container-custom">
        <div className="flex  flex-col md:flex-row gap-6 items-center">
          <h1 className="text-2xl font-bold">Leaderboaed</h1>
          <div>
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-linear-to-r from-green-200 to-green-400 rounded-full"></span>
              All Time Edits
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-linear-to-r from-red-200 to-red-400 rounded-full"></span>
              Edits This Week
            </p>
          </div>
        </div>

        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 mt-2 ">
          <UserAnaly
            greenPercent="70"
            redPercent="30"
            greenNumber="70,368"
            redNumber="30,549"
            pic="user1.webp"
            name="Blar"
          />
          <UserAnaly
            greenPercent="70"
            redPercent="30"
            greenNumber="70,368"
            redNumber="30,549"
            pic="user2.webp"
            name="Json"
          />
          <UserAnaly
            greenPercent="65"
            redPercent="35"
            greenNumber="65,368"
            redNumber="35,549"
            pic="user3.webp"
            name="Kazem"
          />
          <UserAnaly
            greenPercent="40"
            redPercent="60"
            greenNumber="40,368"
            redNumber="60,549"
            pic="user4.webp"
            name="Suni"
          />
          <UserAnaly
            hidden
            greenPercent="53"
            redPercent="47"
            greenNumber="53,368"
            redNumber="47,549"
            pic="user5.webp"
            name="Baby"
          />
          <UserAnaly
            hidden
            greenPercent="95"
            redPercent="5"
            greenNumber="95,368"
            redNumber="5,549"
            pic="user6.webp"
            name="Ho3in"
          />
          <UserAnaly
            hidden
            greenPercent="54"
            redPercent="46"
            greenNumber="54,368"
            redNumber="46,549"
            pic="user1.webp"
            name="Labu"
          />
          <UserAnaly
            hidden
            greenPercent="22"
            redPercent="78"
            greenNumber="22,368"
            redNumber="78,549"
            pic="user2.webp"
            name="Joie"
          />
          <UserAnaly
            hidden={true}
            greenPercent="100"
            redPercent="0"
            greenNumber="100,368"
            redNumber="549"
            pic="user3.webp"
            name="Micheal"
          />
          <UserAnaly
            hidden={true}
            greenPercent="35"
            redPercent="65"
            greenNumber="35,368"
            redNumber="65,549"
            pic="user4.webp"
            name="Lori"
          />
        </div>
      </div>
    </div>
  );
}
