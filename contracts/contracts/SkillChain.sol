// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

contract SkillChain is ERC721, Ownable, Pausable {
    struct Certificate {
        string studentName;
        string courseName;
        string grade;
        uint256 issuedDate;
        address institution;
        bool isRevoked;
    }

    uint256 private _nextTokenId;

    mapping(uint256 => Certificate) private _certificates;
    mapping(address => bool) public authorizedInstitutions;

    event CertificateMinted(
        uint256 indexed tokenId,
        address indexed student,
        address indexed institution,
        string courseName,
        uint256 issuedDate
    );
    event CertificateRevoked(
        uint256 indexed tokenId,
        address indexed institution,
        uint256 revokedDate
    );

    modifier onlyInstitution() {
        require(authorizedInstitutions[msg.sender], "Caller is not an authorized institution");
        _;
    }

    constructor() ERC721("SkillChain Certificate", "SKCERT") Ownable(msg.sender) {}

    function addInstitution(address institution) external onlyOwner {
        require(institution != address(0), "Invalid institution address");
        authorizedInstitutions[institution] = true;
    }

    function mintCertificate(
        address studentWallet,
        string calldata studentName,
        string calldata courseName,
        string calldata grade
    ) external onlyInstitution whenNotPaused returns (uint256 tokenId) {
        require(studentWallet != address(0), "Invalid student address");
        require(bytes(studentName).length > 0, "Student name is required");
        require(bytes(courseName).length > 0, "Course name is required");
        require(bytes(grade).length > 0, "Grade is required");

        tokenId = ++_nextTokenId;

        _safeMint(studentWallet, tokenId);

        _certificates[tokenId] = Certificate({
            studentName: studentName,
            courseName: courseName,
            grade: grade,
            issuedDate: block.timestamp,
            institution: msg.sender,
            isRevoked: false
        });

        emit CertificateMinted(tokenId, studentWallet, msg.sender, courseName, block.timestamp);
    }

    function revokeCertificate(uint256 tokenId) external onlyInstitution whenNotPaused {
        require(_existsToken(tokenId), "Certificate does not exist");

        Certificate storage certificate = _certificates[tokenId];
        require(!certificate.isRevoked, "Certificate already revoked");
        require(
            certificate.institution == msg.sender || owner() == msg.sender,
            "Not allowed to revoke this certificate"
        );

        certificate.isRevoked = true;

        emit CertificateRevoked(tokenId, msg.sender, block.timestamp);
    }

    function verifyCertificate(
        uint256 tokenId
    ) external view returns (Certificate memory certificate, address holder, bool isValid) {
        require(_existsToken(tokenId), "Certificate does not exist");

        certificate = _certificates[tokenId];
        holder = ownerOf(tokenId);
        isValid = !certificate.isRevoked;
    }

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }

    function _existsToken(uint256 tokenId) internal view returns (bool) {
        return _ownerOf(tokenId) != address(0);
    }
}
