import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type Service = {
    name : Text;
    description : Text;
    price : Nat;
  };

  module Service {
    public func compare(service1 : Service, service2 : Service) : Order.Order {
      Text.compare(service1.name, service2.name);
    };
  };

  type SiteInfo = {
    title : Text;
    tagline : Text;
    email : Text;
    phone : Text;
    address : Text;
    facebook : Text;
    twitter : Text;
    linkedin : Text;
  };

  let siteInfo : SiteInfo = {
    title = "Danger Bhai Cybersecurity";
    tagline = "Protecting your digital life";
    email = "contact@dangerbhai.com";
    phone = "+91 98765 43210";
    address = "Mumbai, India";
    facebook = "https://facebook.com/dangerbhaicyber";
    twitter = "https://twitter.com/dangerbhai_";
    linkedin = "https://www.linkedin.com/company/dangerbhai";
  };

  let services : [Service] = [
    {
      name = "Vulnerability Assessment";
      description = "Comprehensive scan for security flaws in systems and networks.";
      price = 15000;
    },
    {
      name = "Penetration Testing";
      description = "Simulated attacks to identify real-world vulnerabilities.";
      price = 25000;
    },
    {
      name = "Security Auditing";
      description = "In-depth review of security policies and configurations.";
      price = 20000;
    },
    {
      name = "Web App Security";
      description = "Protect your web applications from cyber threats.";
      price = 18000;
    },
    {
      name = "Security Training";
      description = "Employee training sessions on best security practices.";
      price = 8000;
    },
    {
      name = "Data Recovery";
      description = "Recover lost or corrupted data securely.";
      price = 12000;
    },
    {
      name = "Firewall Configuration";
      description = "Expert setup and optimization of firewalls.";
      price = 10000;
    },
    {
      name = "Malware Removal";
      description = "Clean your systems from viruses and malware.";
      price = 9000;
    },
  ].sort();

  public query ({ caller }) func getSiteInfo() : async SiteInfo {
    siteInfo;
  };

  public query ({ caller }) func getServices() : async [Service] {
    services;
  };
};
