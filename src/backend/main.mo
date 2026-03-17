import Time "mo:core/Time";
import List "mo:core/List";
import Int "mo:core/Int";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type Birthday = {
    day : Nat;
    month : Nat;
    year : Nat;
  };

  type Score = {
    playerName : Text;
    score : Nat;
    timestamp : Time.Time;
  };

  module Score {
    public func compareByScore(a : Score, b : Score) : Order.Order {
      Nat.compare(b.score, a.score);
    };
  };

  var greetingCount = 0;
  var loveLetter = "";

  let birthday : Map.Map<Text, Birthday> = Map.empty();

  let scoreList = List.empty<Score>();

  public shared ({ caller }) func setBirthday(name : Text, day : Nat, month : Nat, year : Nat) : async () {
    let birthdayRecord : Birthday = {
      day;
      month;
      year;
    };
    birthday.add(name, birthdayRecord);
  };

  public query ({ caller }) func getBirthday(name : Text) : async Birthday {
    switch (birthday.get(name)) {
      case (null) { Runtime.trap("Birthday not found") };
      case (?b) { b };
    };
  };

  public shared ({ caller }) func addScore(playerName : Text, score : Nat) : async () {
    let newScore : Score = {
      playerName;
      score;
      timestamp = Time.now();
    };
    scoreList.add(newScore);
  };

  public query ({ caller }) func getAllScores() : async [Score] {
    scoreList.toArray().sort(Score.compareByScore);
  };

  public shared ({ caller }) func setLoveLetter(content : Text) : async () {
    loveLetter := content;
  };

  public query ({ caller }) func getLoveLetter() : async Text {
    loveLetter;
  };

  public shared ({ caller }) func incrementGreetingCount() : async Nat {
    greetingCount += 1;
    greetingCount;
  };

  public query ({ caller }) func getGreetingCount() : async Nat {
    greetingCount;
  };
};
