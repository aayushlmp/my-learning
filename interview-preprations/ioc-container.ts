// Inversion of control voilation
class Database {
  fetchData() { return "Real Data"; }
}

class UserService {
  private database: Database;

  constructor() {
    // Tight coupling: UserService controls the creation of Database
    this.database = new Database(); 
  }

  getUser() {
    return this.database.fetchData();
  }
}
// IF we want to use mock database we have to modify UserService
/** Using IOC Container/Abstraction or instead of creating instance of Database class instance into 
    UserService we are creating/passing instance from extarnal or explicitly  */
interface DataProvider {
    fetchData: () => string;
}
class RealDatabase implements DataProvider {
    fetchData() {
        return `Real data from production database`
    }
}
class MockDatabase implements DataProvider {
    fetchData() {
        return `Mock data from mock database`
    }
}
class NewUserService {
    constructor(private database: DataProvider) {}
    getData() {
        this.database.fetchData()
    }
}
const realData = new NewUserService(new RealDatabase())
const mockData = new NewUserService(new MockDatabase())