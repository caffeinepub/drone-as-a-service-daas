import Text "mo:core/Text";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

actor {
  type Inquiry = {
    industry : Text;
    assetSize : Text;
    name : Text;
    email : Text;
    phone : Text;
    message : ?Text;
    timestamp : Int;
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Int.compare(inquiry2.timestamp, inquiry1.timestamp);
    };
  };

  let inquiries = Map.empty<Int, Inquiry>();

  public shared ({ caller }) func submitInquiry(industry : Text, assetSize : Text, name : Text, email : Text, phone : Text, message : ?Text) : async () {
    let timestamp = Time.now();
    if (inquiries.containsKey(timestamp)) { Runtime.trap("System error, please submit query again") };

    let inquiry : Inquiry = {
      industry;
      assetSize;
      name;
      email;
      phone;
      message;
      timestamp;
    };

    inquiries.add(timestamp, inquiry);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray().sort();
  };
};
