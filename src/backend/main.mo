import OutCall "http-outcalls/outcall";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Principal "mo:core/Principal";

actor {
  // Data types for Sarvam AI
  type SarvamRequest = {
    model : Text;
    messages : [SarvamMessage];
  };
  type SarvamMessage = {
    content : Text;
    role : Text;
  };
  type SarvamResponse = {
    choices : [SarvamChoice];
  };
  type SarvamChoice = {
    message : SarvamMessage;
  };
  type TranslationRequest = {
    source : Text;
    source_language : Text;
    target_language : Text;
    model : Text;
  };
  type TranslationResponse = {
    content : Text;
  };
  type Language = {
    code : Text;
    name : Text;
  };
  type Profile = {
    username : Text;
    language : Text;
  };

  module Profile {
    public func compare(profile1 : Profile, profile2 : Profile) : Order.Order {
      Text.compare(profile1.username, profile2.username);
    };
  };

  let languageList : [Language] = [
    { code = "en"; name = "English" },
    { code = "hi"; name = "Hindi" },
    { code = "ta"; name = "Tamil" },
    { code = "kn"; name = "Kannada" },
    { code = "ml"; name = "Malayalam" },
    { code = "te"; name = "Telugu" },
    { code = "mr"; name = "Marathi" },
    { code = "bn"; name = "Bengali" },
    { code = "gu"; name = "Gujarati" },
    { code = "pa"; name = "Punjabi" },
    { code = "ur"; name = "Urdu" },
    { code = "or"; name = "Odia" },
    { code = "as"; name = "Assamese" },
    { code = "ma"; name = "Manipuri" },
    { code = "ks"; name = "Kashmiri" },
    { code = "ne"; name = "Nepali" },
  ];

  // Persistent storage for API key and profiles
  var apiKey : ?Text = null;
  let profiles = Map.empty<Principal, Profile>();

  // Helper function for HTTP outcall transformation
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Profile management
  public shared ({ caller }) func register(username : Text, language : Text) : async () {
    if (profiles.containsKey(caller)) { Runtime.trap("This user is already registered.") };
    let profile : Profile = {
      username;
      language;
    };
    profiles.add(caller, profile);
  };

  public query ({ caller }) func isRegistered() : async Bool {
    profiles.containsKey(caller);
  };

  public query ({ caller }) func getProfile() : async Profile {
    switch (profiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) { profile };
    };
  };

  public shared ({ caller }) func updateProfile(username : Text, language : Text) : async () {
    switch (profiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?_) {
        let profile : Profile = {
          username;
          language;
        };
        profiles.add(caller, profile);
      };
    };
  };

  // Helper function to build headers with API key
  func buildAuthHeaders() : async [OutCall.Header] {
    let key = switch (apiKey) {
      case (null) { Runtime.trap("API key not set") };
      case (?k) { k };
    };
    [{ name = "Authorization"; value = "Bearer " # key }];
  };

  // Sarvam AI chat function
  public shared ({ caller }) func sarvamChat(message : Text, language : Text) : async Text {
    let body = "{ \"model\": \"saaras:instruct\", \"messages\": [{\"role\": \"user\", \"content\": \"" # message # "\"}] }";
    let headers = await buildAuthHeaders();
    let response = await OutCall.httpPostRequest("https://api.sarvam.ai/v1/chat/completions", headers, body, transform);
    response;
  };

  // Sarvam AI translate function
  public shared ({ caller }) func sarvamTranslate(text : Text, sourceLang : Text, targetLang : Text) : async Text {
    let body = "{ \"source\": \"" # text # "\", \"source_language\": \"" # sourceLang # "\", \"target_language\": \"" # targetLang # "\", \"model\": \"saaras:translate\" }";
    let headers = await buildAuthHeaders();
    let response = await OutCall.httpPostRequest("https://api.sarvam.ai/translate", headers, body, transform);
    response;
  };

  // API key management
  public shared ({ caller }) func setApiKey(key : Text) : async () {
    apiKey := ?key;
  };

  public query ({ caller }) func getAllLanguages() : async [Language] {
    languageList;
  };

  public query ({ caller }) func getAllProfiles() : async [Profile] {
    profiles.values().toArray().sort();
  };

  public query ({ caller }) func profilesSize() : async Nat {
    profiles.size();
  };
};
