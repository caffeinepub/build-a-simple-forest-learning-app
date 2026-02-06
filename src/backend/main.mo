import Array "mo:core/Array";

actor {
  type ForestFact = {
    title : Text;
    description : Text;
  };

  type Threat = {
    title : Text;
    description : Text;
    mitigation : Text;
  };

  type Action = {
    title : Text;
    description : Text;
  };

  let forestFacts : [ForestFact] = [
    {
      title = "Forests are Carbon Sinks";
      description = "Forests help absorb carbon dioxide from the atmosphere, slowing climate change.";
    },
    {
      title = "Biodiversity Hotspots";
      description = "Forests are home to over 80% of terrestrial animals and plants.";
    },
  ];

  let threats : [Threat] = [
    {
      title = "Deforestation";
      description = "Large-scale clearing of forests for agriculture and logging.";
      mitigation = "Support sustainable wood products and reduce paper waste.";
    },
    {
      title = "Wildfires";
      description = "Uncontrolled fires can destroy large areas of forest.";
      mitigation = "Practice fire safety and support reforestation efforts.";
    },
  ];

  let actions : [Action] = [
    {
      title = "Plant Trees";
      description = "Participate in tree planting initiatives in your community.";
    },
    {
      title = "Reduce Paper Use";
      description = "Opt for digital documents and recycle paper products.";
    },
  ];

  public query ({ caller }) func getAllEducationalContent() : async {
    facts : [ForestFact];
    threats : [Threat];
    actions : [Action];
  } {
    {
      facts = forestFacts;
      threats = threats;
      actions = actions;
    };
  };
};
